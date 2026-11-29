import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import crypto from 'crypto'

const SITE_URL = 'https://weddingproject-invite.vercel.app'
const SPREADSHEET_ID = '1FER-AL6e9l0bRSseMdkt_jRU-dLRQaip-fEuupxFYaM'
const SHEET_NAME = 'Images'
const META_IMAGE_KEYS = ['thumbnail', 'thumb', 'og_image', 'twitter_image', 'preview', 'groom', 'cover']

function formatDriveUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return ''
    const trimmed = rawUrl.trim()
    if (trimmed.startsWith('http') && !trimmed.includes('drive.google.com') && !trimmed.includes('docs.google.com')) {
        return trimmed
    }
    const match = trimmed.match(/[-\w]{25,}/)
    return match ? `https://lh3.googleusercontent.com/d/${match[0]}` : trimmed
}

async function fetchMetaImageFromSheet() {
    const gvizUrl = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(SHEET_NAME)}`
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)

    try {
        const res = await fetch(gvizUrl, { signal: controller.signal })
        if (!res.ok) return ''
        const text = await res.text()
        const jsonString = text.replace(/^[^{]*/, '').replace(/[^}]*$/, '')
        const gvizData = JSON.parse(jsonString)
        const rows = gvizData?.table?.rows || []
        const cols = gvizData?.table?.cols || []
        const map = {}

        // Tìm cột Thumbnail URL (hỗ trợ cả "Thumbnail URL" lẫn "Thumnail URL")
        let thumbUrlColIdx = cols.findIndex(c => c && /thumb?nail\s*url/i.test(c.label || ''))
        if (thumbUrlColIdx === -1) {
            const thumbIdColIdx = cols.findIndex(c => c && /thumb?nail\s*id/i.test(c.label || ''))
            if (thumbIdColIdx !== -1) thumbUrlColIdx = thumbIdColIdx + 1
        }
        if (thumbUrlColIdx === -1 && rows.length > 0) {
            const firstCells = rows[0].c || []
            thumbUrlColIdx = firstCells.findIndex(c => c && /thumb?nail\s*url/i.test(String(c.v || '')))
        }

        if (thumbUrlColIdx !== -1) {
            for (const r of rows) {
                const rawThumb = r.c?.[thumbUrlColIdx]?.v != null ? String(r.c[thumbUrlColIdx].v).trim() : ''
                if (rawThumb && !/thumb?nail\s*url/i.test(rawThumb)) {
                    const formatted = (rawThumb.startsWith('http') || rawThumb.length >= 25)
                        ? formatDriveUrl(rawThumb)
                        : rawThumb
                    if (formatted) return formatted
                }
            }
        }

        for (const r of rows) {
            const cells = r.c || []
            for (let colIdx = 0; colIdx < cells.length - 1; colIdx++) {
                const idVal = cells[colIdx]?.v != null ? String(cells[colIdx].v).trim() : ''
                const urlVal = cells[colIdx + 1]?.v != null ? String(cells[colIdx + 1].v).trim() : ''
                if (idVal && urlVal) {
                    map[idVal] = (urlVal.startsWith('http') || urlVal.length >= 25)
                        ? formatDriveUrl(urlVal)
                        : urlVal
                }
            }
        }

        for (const key of META_IMAGE_KEYS) {
            if (map[key]) return map[key]
        }
    } catch (err) {
        console.warn('[google-sheet-meta] Không thể lấy ảnh meta từ Google Sheet, dùng ảnh mặc định:', err.message)
    } finally {
        clearTimeout(timeout)
    }

    return ''
}

function getImageDimensions(buffer, contentType) {
    try {
        if (contentType === 'image/png' && buffer.length >= 24) {
            return {
                width: buffer.readUInt32BE(16),
                height: buffer.readUInt32BE(20)
            }
        }
        if (contentType === 'image/jpeg' && buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
            let offset = 2
            while (offset < buffer.length - 9) {
                if (buffer[offset] !== 0xff) {
                    offset++
                    continue
                }
                const marker = buffer[offset + 1]
                if (marker === 0xd9 || marker === 0xda) break
                const isSof = (marker >= 0xc0 && marker <= 0xc3) ||
                    (marker >= 0xc5 && marker <= 0xc7) ||
                    (marker >= 0xc9 && marker <= 0xcb) ||
                    (marker >= 0xcd && marker <= 0xcf)
                if (isSof) {
                    return {
                        height: buffer.readUInt16BE(offset + 5),
                        width: buffer.readUInt16BE(offset + 7)
                    }
                }
                const blockLength = buffer.readUInt16BE(offset + 2)
                if (blockLength < 2) break
                offset += 2 + blockLength
            }
        }
    } catch (_) { }
    return null
}

async function downloadImageAsset(imageUrl) {
    if (!imageUrl || !imageUrl.startsWith('http')) return null
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 12000)

    try {
        const res = await fetch(imageUrl, {
            signal: controller.signal,
            redirect: 'follow',
            headers: { 'User-Agent': 'Mozilla/5.0' }
        })
        if (!res.ok) return null

        const contentType = (res.headers.get('content-type') || 'image/jpeg').split(';')[0].trim()
        if (!contentType.startsWith('image/')) return null

        const buffer = Buffer.from(await res.arrayBuffer())
        if (!buffer.length) return null

        let ext = 'jpg'
        if (contentType === 'image/png') ext = 'png'
        else if (contentType === 'image/webp') ext = 'webp'

        const dims = getImageDimensions(buffer, contentType)
        const hash = crypto.createHash('md5').update(buffer).digest('hex').slice(0, 8)
        return {
            buffer,
            contentType,
            width: dims?.width || 0,
            height: dims?.height || 0,
            fileName: `og-thumbnail.${ext}`,
            publicUrl: `${SITE_URL}/og-thumbnail.${ext}?v=${hash}`
        }
    } catch (err) {
        console.warn('[google-sheet-meta] Không thể tải ảnh về host tĩnh:', err.message)
        return null
    } finally {
        clearTimeout(timeout)
    }
}

function googleSheetMetaPlugin() {
    let isBuild = false
    let resolved = false
    let finalMetaUrl = ''
    let finalMimeType = 'image/jpeg'
    let finalWidth = 0
    let finalHeight = 0
    let downloadedAsset = null

    async function resolveMeta() {
        if (resolved) return
        resolved = true

        const sheetImageUrl = await fetchMetaImageFromSheet()
        if (!sheetImageUrl) {
            finalMetaUrl = `${SITE_URL}/images/avatar_nam.jpg`
            return
        }

        if (isBuild) {
            downloadedAsset = await downloadImageAsset(sheetImageUrl)
            if (downloadedAsset) {
                finalMetaUrl = downloadedAsset.publicUrl
                finalMimeType = downloadedAsset.contentType
                finalWidth = downloadedAsset.width
                finalHeight = downloadedAsset.height
                return
            }
        }

        finalMetaUrl = sheetImageUrl.startsWith('http')
            ? sheetImageUrl
            : `${SITE_URL}${sheetImageUrl.startsWith('/') ? '' : '/'}${sheetImageUrl}`
    }

    return {
        name: 'google-sheet-meta-image',
        configResolved(config) {
            isBuild = config.command === 'build'
        },
        async buildStart() {
            if (isBuild) {
                await resolveMeta()
            }
        },
        async transformIndexHtml(html) {
            await resolveMeta()
            if (!finalMetaUrl) return html

            const extraMeta = [
                `  <meta property="og:image:secure_url" content="${finalMetaUrl}">`,
                `  <meta property="og:image:type" content="${finalMimeType}">`,
                finalWidth ? `  <meta property="og:image:width" content="${finalWidth}">` : '',
                finalHeight ? `  <meta property="og:image:height" content="${finalHeight}">` : '',
                `  <meta property="og:image:alt" content="Thiệp Cưới Lê Hoàng Thiện & Phan Linh">`
            ].filter(Boolean).join('\n')

            let updated = html
                .replace(
                    /(<meta\s+property="og:image"\s+content=")[^"]*("\s*\/?>)/i,
                    `$1${finalMetaUrl}$2\n${extraMeta}`
                )
                .replace(
                    /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/i,
                    `$1${finalMetaUrl}$2`
                )

            return updated
        },
        generateBundle() {
            if (downloadedAsset) {
                this.emitFile({
                    type: 'asset',
                    fileName: downloadedAsset.fileName,
                    source: downloadedAsset.buffer
                })
            }
        }
    }
}

export default defineConfig({
    plugins: [vue(), googleSheetMetaPlugin()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src')
        }
    }
})