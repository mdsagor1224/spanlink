<template>
  <section id="features" class="features-section">
    <div class="inner">
      <span class="section-tag">⚡ Features</span>
      <h2 class="section-title">Everything you need,<br>nothing you don't.</h2>
      <p class="section-sub">Built for creators, marketers, and developers who care about clean, trackable links.</p>

      <div class="features-grid">
        <div
          class="feat-card"
          v-for="feat in features"
          :key="feat.title"
        >
          <div class="feat-icon" :style="{ background: feat.bg }">{{ feat.icon }}</div>
          <div class="feat-title">{{ feat.title }}</div>
          <div class="feat-desc">{{ feat.desc }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    icon: '⚡', bg: 'rgba(108,59,255,0.1)',
    title: 'Instant Shortening',
    desc:  'Shorten any URL in under a second. No account needed. Paste, click, share — it\'s that fast.',
  },
  {
    icon: '✏️', bg: 'rgba(0,212,255,0.1)',
    title: 'Custom Aliases',
    desc:  'Use your brand name in the URL. Instead of random characters, get something memorable like /launch.',
  },
  {
    icon: '📊', bg: 'rgba(255,62,140,0.1)',
    title: 'Click Analytics',
    desc:  'See how many times your link was clicked, where from, and what device. Real-time, clean dashboard.',
  },
  {
    icon: '🔒', bg: 'rgba(0,192,122,0.1)',
    title: 'Link Privacy',
    desc:  'Password-protect your links or set them to expire after a specific date or number of clicks.',
  },
  {
    icon: '📱', bg: 'rgba(255,180,0,0.1)',
    title: 'QR Code Generation',
    desc:  'Every short link comes with a downloadable QR code. Perfect for print, events, and offline campaigns.',
  },
  {
    icon: '🔗', bg: 'rgba(108,59,255,0.1)',
    title: 'API Access',
    desc:  'Shorten links programmatically. Our REST API integrates with your app, bot, or workflow in minutes.',
  },
]
</script>

<style scoped>
.features-section { padding: 80px 5vw; }
.inner { max-width: 1100px; margin: 0 auto; }

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px; margin-top: 48px;
}
.feat-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius); padding: 28px;
  transition: transform .2s, box-shadow .2s, border-color .2s;
  cursor: default;
}
.feat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(108,59,255,0.1);
  border-color: rgba(108,59,255,0.3);
}
.feat-icon {
  width: 48px; height: 48px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 18px; font-size: 1.4rem;
}
.feat-title {
  font-family: 'Syne', sans-serif;
  font-weight: 700; font-size: 1.05rem; margin-bottom: 8px;
}
.feat-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.7; }
</style>
