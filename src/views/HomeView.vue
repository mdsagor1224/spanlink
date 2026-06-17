<template>
  <div>
    <!-- HERO -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-orb orb1"></div>
      <div class="hero-orb orb2"></div>

      <div class="hero-badge">
        <span class="badge-dot"></span>
        100% Free · No Sign-up Required
      </div>

      <h1>Short Links.<br><span class="grad-text">Big Impact.</span></h1>
      <p class="hero-sub">
        Turn long, messy URLs into clean, powerful links in one click.<br>Share anywhere, track everything.
      </p>

      <ShortenerBox @shortened="onShortened" @copied="onCopied" />
    </section>

    <StatsStrip />
    <FeaturesSection />
    <HowItWorks />
    <PricingSection />
    <CtaSection />

    <ToastNotification
      :visible="toast.visible.value"
      :message="toast.message.value"
    />
  </div>
</template>

<script setup>
import { useToast }         from '@/composables/useToast'
import ShortenerBox         from '@/components/ShortenerBox.vue'
import StatsStrip           from '@/components/StatsStrip.vue'
import FeaturesSection      from '@/components/FeaturesSection.vue'
import HowItWorks           from '@/components/HowItWorks.vue'
import PricingSection       from '@/components/PricingSection.vue'
import CtaSection           from '@/components/CtaSection.vue'
import ToastNotification    from '@/components/ToastNotification.vue'

const toast = useToast()

function onShortened(url) {
  toast.showToast(`✨ Link shortened: ${url}`)
}

function onCopied() {
  toast.showToast('📋 Copied to clipboard!')
}
</script>

<style scoped>
/* ── HERO ── */
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 100px 5vw 60px;
  text-align: center;
  position: relative; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0; z-index: 0;
  background:
    radial-gradient(ellipse 60% 50% at 20% 30%, rgba(108,59,255,0.12) 0%, transparent 70%),
    radial-gradient(ellipse 50% 40% at 80% 70%, rgba(0,212,255,0.10) 0%, transparent 70%),
    radial-gradient(ellipse 40% 40% at 60% 20%, rgba(255,62,140,0.08) 0%, transparent 70%);
}
.hero-orb {
  position: absolute; border-radius: 50%;
  filter: blur(80px); animation: float 8s ease-in-out infinite;
}
.orb1 { width: 500px; height: 500px; background: var(--violet); top: -100px; left: -150px; opacity: 0.06; }
.orb2 { width: 400px; height: 400px; background: var(--cyan); bottom: -80px; right: -100px; opacity: 0.07; animation-delay: -3s; }

.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(108,59,255,0.1);
  border: 1px solid rgba(108,59,255,0.25);
  padding: 6px 16px; border-radius: 50px;
  font-size: 0.8rem; font-weight: 600; color: var(--violet);
  margin-bottom: 28px; position: relative; z-index: 1;
}
.badge-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--violet); animation: pulse 2s infinite;
}

.hero h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(2.4rem, 6vw, 5rem);
  font-weight: 800; line-height: 1.08;
  letter-spacing: -0.03em; margin-bottom: 20px;
  position: relative; z-index: 1;
}
.hero-sub {
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: var(--muted); max-width: 560px;
  margin: 0 auto 48px;
  position: relative; z-index: 1;
}
</style>
