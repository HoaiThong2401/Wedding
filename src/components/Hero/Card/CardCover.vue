<template>
  <div
    class="card-cover-unfold"
    :class="{ 'unfolded': isUnfolded }"
  >
    <!-- Silk brocade subtle pattern & animated gold shimmer -->
    <div class="cover-brocade-pattern"></div>
    <div class="cover-shimmer-beam"></div>

    <!-- Floating gold dust sparkles -->
    <div class="gold-sparkles" aria-hidden="true">
      <span class="sparkle s1">✦</span>
      <span class="sparkle s2">✧</span>
      <span class="sparkle s3">✦</span>
      <span class="sparkle s4">✧</span>
      <span class="sparkle s5">✦</span>
      <span class="sparkle s6">✧</span>
    </div>

    <div class="cover-frame-outer">
      <div class="cover-frame-inner">
        <!-- Double inner hairline gold border -->
        <div class="cover-hairline-border"></div>

        <!-- Gold Oriental Fretwork Corners -->
        <div class="cover-fret tl">
          <svg viewBox="0 0 45 45" fill="none" stroke="#f0d28a">
            <path d="M 0,45 L 0,0 L 45,0" stroke-width="2" />
            <path d="M 5,38 L 5,5 L 38,5 L 38,18 L 18,18 L 18,11 L 11,11 L 11,26 L 26,26 L 26,38 L 5,38" stroke-width="1.3" />
          </svg>
        </div>
        <div class="cover-fret tr">
          <svg viewBox="0 0 45 45" fill="none" stroke="#f0d28a">
            <path d="M 0,45 L 0,0 L 45,0" stroke-width="2" />
            <path d="M 5,38 L 5,5 L 38,5 L 38,18 L 18,18 L 18,11 L 11,11 L 11,26 L 26,26 L 26,38 L 5,38" stroke-width="1.3" />
          </svg>
        </div>
        <div class="cover-fret bl">
          <svg viewBox="0 0 45 45" fill="none" stroke="#f0d28a">
            <path d="M 0,45 L 0,0 L 45,0" stroke-width="2" />
            <path d="M 5,38 L 5,5 L 38,5 L 38,18 L 18,18 L 18,11 L 11,11 L 11,26 L 26,26 L 26,38 L 5,38" stroke-width="1.3" />
          </svg>
        </div>
        <div class="cover-fret br">
          <svg viewBox="0 0 45 45" fill="none" stroke="#f0d28a">
            <path d="M 0,45 L 0,0 L 45,0" stroke-width="2" />
            <path d="M 5,38 L 5,5 L 38,5 L 38,18 L 18,18 L 18,11 L 11,11 L 11,26 L 26,26 L 26,38 L 5,38" stroke-width="1.3" />
          </svg>
        </div>

        <!-- Cherry Blossoms -->
        <img
          src="/images/cherry-blossom-cluster.png"
          alt="Hoa đào"
          class="cover-blossom-deco tl"
        />
        <img
          src="/images/cherry-blossom-cluster.png"
          alt="Hoa đào"
          class="cover-blossom-deco br"
        />

        <!-- Subtle center radial glow behind emblem -->
        <div class="cover-center-halo"></div>

        <div class="cover-content">
          <!-- Imperial Gold Medallion with Rotating Rings -->
          <div class="imperial-medallion">
            <div class="medallion-ring outer-ring"></div>
            <div class="medallion-ring inner-ring"></div>
            <div class="medallion-core">
              <span class="symbol-gold-text">囍</span>
            </div>
          </div>

          <div class="cover-top-ornament">
            <span class="orn-line"></span>
            <span class="orn-diamond">❖</span>
            <span class="orn-label">WEDDING INVITATION</span>
            <span class="orn-diamond">❖</span>
            <span class="orn-line"></span>
          </div>

          <div class="cover-names-wrap">
            <h1 class="cover-couple-names">Hoàng Thiện <span>&</span> Phan Linh</h1>
          </div>

          <div class="cover-tagline-wrap">
            <span class="cover-tagline">THIỆP MỜI LỄ TÂN HÔN</span>
          </div>

          <div class="wedding-date-tag">
            <span class="date-star">✦</span>
            <span class="date-text">06 . 01 . 2027</span>
            <span class="date-star">✦</span>
          </div>

          <p class="save-the-date">SAVE OUR SPECIAL DAY</p>

          <div class="cover-open-cue">
            <span class="cue-text">Chạm để mở thiệp</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isUnfolded: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.card-cover-unfold {
  position: absolute;
  inset: 0;
  z-index: 20;
  transform-origin: left center;
  transition: transform 2.0s cubic-bezier(0.25, 1, 0.35, 1),
              opacity 1.4s ease 0.6s,
              box-shadow 2.0s ease;
  cursor: pointer;
  border-radius: 16px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 35%, #9d1e2a 0%, #7a121b 55%, #46060b 100%);
  box-shadow:
    0 32px 75px rgba(42, 6, 12, 0.5),
    inset 0 0 0 1.5px rgba(240, 210, 138, 0.7),
    inset 0 0 45px rgba(0, 0, 0, 0.45);
  backface-visibility: hidden;
  will-change: transform, opacity;
}

/* Fine Oriental Brocade Pattern */
.cover-brocade-pattern {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 25% 25%, rgba(255, 226, 150, 0.08) 1.5px, transparent 1.5px),
    radial-gradient(circle at 75% 75%, rgba(255, 226, 150, 0.08) 1.5px, transparent 1.5px),
    repeating-linear-gradient(
      45deg,
      rgba(223, 186, 115, 0.035) 0px,
      rgba(223, 186, 115, 0.035) 1px,
      transparent 1px,
      transparent 16px
    ),
    repeating-linear-gradient(
      -45deg,
      rgba(223, 186, 115, 0.035) 0px,
      rgba(223, 186, 115, 0.035) 1px,
      transparent 1px,
      transparent 16px
    );
  background-size: 28px 28px, 28px 28px, 100% 100%, 100% 100%;
  pointer-events: none;
  z-index: 1;
}

.cover-shimmer-beam {
  position: absolute;
  top: -55%;
  left: -55%;
  width: 210%;
  height: 210%;
  background: linear-gradient(
    45deg,
    transparent 44%,
    rgba(255, 236, 170, 0.14) 48%,
    rgba(255, 248, 220, 0.28) 50%,
    rgba(255, 236, 170, 0.14) 52%,
    transparent 56%
  );
  transform: rotate(25deg);
  pointer-events: none;
  z-index: 3;
  animation: shimmerPass 5.5s ease-in-out infinite;
}

@keyframes shimmerPass {
  0%, 100% {
    transform: rotate(25deg) translateY(-85%);
    opacity: 0;
  }
  25%, 55% {
    transform: rotate(25deg) translateY(85%);
    opacity: 1;
  }
}

/* Floating Gold Sparkles */
.gold-sparkles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

.sparkle {
  position: absolute;
  color: #ffe8a3;
  font-size: 11px;
  opacity: 0;
  text-shadow: 0 0 8px rgba(255, 220, 120, 0.9);
  animation: twinkleSparkle 3.6s ease-in-out infinite;
}

.s1 { top: 18%; left: 20%; animation-delay: 0s; font-size: 10px; }
.s2 { top: 24%; right: 22%; animation-delay: 0.9s; font-size: 13px; }
.s3 { top: 55%; left: 14%; animation-delay: 1.7s; font-size: 9px; }
.s4 { top: 62%; right: 16%; animation-delay: 2.3s; font-size: 11px; }
.s5 { bottom: 20%; left: 26%; animation-delay: 1.2s; font-size: 10px; }
.s6 { bottom: 26%; right: 28%; animation-delay: 2.8s; font-size: 9px; }

@keyframes twinkleSparkle {
  0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
  50% { opacity: 0.9; transform: scale(1.15) rotate(25deg); }
}

.card-cover-unfold.unfolded {
  transform: rotateY(-135deg) scale(0.98);
  opacity: 0;
  pointer-events: none;
}

.cover-frame-outer {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  padding: 11px;
  box-sizing: border-box;
}

.cover-frame-inner {
  width: 100%;
  height: 100%;
  border: 1.5px solid rgba(240, 210, 138, 0.88);
  border-radius: 10px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 42%, rgba(168, 32, 46, 0.45) 0%, rgba(110, 16, 24, 0.65) 60%, rgba(58, 7, 12, 0.9) 100%);
  padding: 20px 24px;
  box-sizing: border-box;
  overflow: hidden;
  box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.55);
}

.cover-hairline-border {
  position: absolute;
  inset: 5px;
  border: 1px solid rgba(240, 210, 138, 0.35);
  border-radius: 7px;
  pointer-events: none;
  z-index: 4;
}

.cover-center-halo {
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 215, 120, 0.16) 0%, rgba(223, 186, 115, 0.05) 45%, transparent 72%);
  pointer-events: none;
  z-index: 3;
}

/* Fret Corners */
.cover-fret {
  position: absolute;
  width: 34px;
  height: 34px;
  pointer-events: none;
  z-index: 6;
  filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.6));
}

.cover-fret.tl { top: 9px; left: 9px; }
.cover-fret.tr { top: 9px; right: 9px; transform: scaleX(-1); }
.cover-fret.bl { bottom: 9px; left: 9px; transform: scaleY(-1); }
.cover-fret.br { bottom: 9px; right: 9px; transform: scale(-1); }

/* Cherry Blossoms */
.cover-blossom-deco {
  position: absolute;
  pointer-events: none;
  z-index: 4;
  width: 145px;
  height: 145px;
  object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.45));
  opacity: 0.92;
}

.cover-blossom-deco.tl {
  top: -16px;
  left: -16px;
  transform: rotate(-10deg);
}

.cover-blossom-deco.br {
  bottom: -20px;
  right: -20px;
  transform: rotate(170deg) scale(1.15);
}

/* Cover Content */
.cover-content {
  text-align: center;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 7;
}

/* Imperial Gold Medallion */
.imperial-medallion {
  position: relative;
  width: 82px;
  height: 82px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.medallion-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.outer-ring {
  inset: 0;
  border: 1.5px dashed rgba(247, 224, 163, 0.75);
  animation: slowSpin 26s linear infinite;
}

.inner-ring {
  inset: 6px;
  border: 1.5px solid rgba(223, 186, 115, 0.9);
  box-shadow: 0 0 18px rgba(255, 215, 115, 0.35), inset 0 0 14px rgba(255, 215, 115, 0.22);
}

.medallion-core {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #9b1d28 0%, #6d0e16 70%, #44050a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2px 6px rgba(255, 230, 160, 0.25), 0 4px 12px rgba(0, 0, 0, 0.45);
}

@keyframes slowSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.symbol-gold-text {
  font-family: var(--font-serif);
  font-size: 38px;
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(135deg, #ffffff 0%, #fff0b3 30%, #dfba73 70%, #b8860b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.75));
}

/* Top ornament */
.cover-top-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 4px;
}

.orn-line {
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #f0d28a, transparent);
}

.orn-diamond {
  color: #f0d28a;
  font-size: 9px;
}

.orn-label {
  font-family: var(--font-serif);
  font-size: 10.5px;
  letter-spacing: 3.5px;
  color: #f5db9c;
  font-weight: 600;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
}

/* Couple Names with Animated Gold Foil Sheen */
.cover-names-wrap {
  margin: 4px 0 8px;
}

.cover-couple-names {
  font-family: var(--font-script);
  font-size: 52px;
  background: linear-gradient(
    110deg,
    #dfba73 0%,
    #fff7d6 22%,
    #f3cf7a 42%,
    #ffffff 52%,
    #e5be6d 70%,
    #fff1bd 100%
  );
  background-size: 220% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 500;
  margin: 0;
  line-height: 1.2;
  filter: drop-shadow(0 3px 10px rgba(0, 0, 0, 0.85));
  animation: foilShine 6s linear infinite;
}

@keyframes foilShine {
  0% { background-position: 0% center; }
  100% { background-position: 220% center; }
}

.cover-couple-names span {
  font-size: 36px;
  margin: 0 5px;
}

/* THIỆP MỜI */
.cover-tagline-wrap {
  margin-bottom: 12px;
}

.cover-tagline {
  font-family: var(--font-serif);
  font-size: 13.5px;
  letter-spacing: 4.5px;
  font-weight: 700;
  color: #f4d892;
  text-transform: uppercase;
  border-top: 1px solid rgba(240, 210, 138, 0.45);
  border-bottom: 1px solid rgba(240, 210, 138, 0.45);
  padding: 4px 16px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.75);
}

/* Date Tag */
.wedding-date-tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, rgba(240, 210, 138, 0.18), rgba(223, 186, 115, 0.08));
  border: 1px solid rgba(240, 210, 138, 0.55);
  padding: 5px 20px;
  border-radius: 50px;
  margin-bottom: 8px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(255, 240, 190, 0.25);
}

.date-star {
  color: #f7e0a3;
  font-size: 10px;
}

.date-text {
  font-family: var(--font-serif);
  font-size: 15px;
  letter-spacing: 3.2px;
  color: #fff0bd;
  font-weight: 700;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
}

.save-the-date {
  font-size: 10px;
  letter-spacing: 4px;
  color: #dfba73;
  font-weight: 600;
  text-transform: uppercase;
  margin: 0 0 10px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.65);
}

/* Subtle tap cue */
.cover-open-cue {
  display: inline-flex;
  align-items: center;
  padding: 3px 14px;
  border-radius: 999px;
  background: rgba(255, 240, 195, 0.1);
  border: 1px solid rgba(240, 210, 138, 0.32);
  animation: cuePulse 2.6s ease-in-out infinite;
}

.cue-text {
  font-family: var(--font-serif);
  font-size: 11px;
  font-style: italic;
  letter-spacing: 1px;
  color: #ffeab3;
}

@keyframes cuePulse {
  0%, 100% { opacity: 0.65; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-2px); }
}

@media (max-width: 992px) {
  .card-cover-unfold.unfolded {
    transform: rotateY(-110deg) scale(0.92);
  }

  .cover-couple-names {
    font-size: 40px;
  }
}

@media (max-width: 576px) {
  .cover-frame-outer {
    padding: 7px;
  }

  .cover-frame-inner {
    padding: 16px 12px;
  }

  .imperial-medallion {
    width: 66px;
    height: 66px;
    margin-bottom: 8px;
  }

  .medallion-core {
    width: 50px;
    height: 50px;
  }

  .symbol-gold-text {
    font-size: 30px;
  }

  .orn-label {
    font-size: 9px;
    letter-spacing: 2.2px;
  }

  .orn-line {
    width: 20px;
  }

  .cover-couple-names {
    font-size: clamp(22px, 6.6vw, 30px);
    white-space: nowrap;
  }

  .cover-couple-names span {
    font-size: clamp(17px, 5vw, 22px);
    margin: 0 3px;
  }

  .cover-tagline {
    font-size: 11px;
    letter-spacing: 2.8px;
    padding: 3px 12px;
  }

  .date-text {
    font-size: 13px;
    letter-spacing: 2.4px;
  }

  .cover-blossom-deco {
    width: 98px;
    height: 98px;
  }
}
</style>
