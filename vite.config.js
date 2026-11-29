import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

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
    const timeout = setTimeout(() => controller.abort(), 6000)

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

function googleSheetMetaPlugin() {
    let cachedMetaImage = null

    return {
        name: 'google-sheet-meta-image',
        async transformIndexHtml(html) {
            if (cachedMetaImage === null) {
                cachedMetaImage = await fetchMetaImageFromSheet()
            }
            if (!cachedMetaImage) return html

            return html
                .replace(
                    /(<meta\s+property="og:image"\s+content=")[^"]*(")/i,
                    `$1${cachedMetaImage}$2`
                )
                .replace(
                    /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/i,
                    `$1${cachedMetaImage}$2`
                )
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