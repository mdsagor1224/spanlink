<template>
  <section class="cta-section">
    <div class="cta-inner">
      <h2>Start shortening links<br>right now — free.</h2>
      <p>No credit card. No sign-up required. Just fast, clean short links.</p>
      <button class="btn-white" @click="scrollToTop">⚡ Shorten Your First Link</button>
    </div>
  </section>
</template>

<script setup>
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.cta-section { padding: 80px 5vw; text-align: center; }
.cta-inner {
  max-width: 700px; margin: 0 auto;
  background: linear-gradient(135deg, var(--violet) 0%, #4B0FCF 60%, #7B2FFF 100%);
  border-radius: 28px; padding: 60px 40px;
  position: relative; overflow: hidden;
}
.cta-inner::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(circle at 80% 20%, rgba(0,212,255,0.2) 0%, transparent 60%),
    radial-gradient(circle at 20% 80%, rgba(255,62,140,0.15) 0%, transparent 50%);
}
.cta-inner * { position: relative; z-index: 1; }
.cta-inner h2 {
  font-family: 'Syne', sans-serif; font-weight: 800;
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  color: white; margin-bottom: 16px; line-height: 1.15;
}
.cta-inner p { color: rgba(255,255,255,0.75); margin-bottom: 32px; font-size: 1rem; }
.btn-white {
  display: inline-flex; align-items: center; gap: 8px;
  height: 52px; padding: 0 32px;
  background: white; color: var(--violet);
  border-radius: 12px; border: none;
  font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem;
  cursor: pointer; transition: transform .2s, box-shadow .2s;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}
.btn-white:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.25); }

@media (max-width: 480px) { .cta-inner { padding: 40px 24px; } }
</style>
