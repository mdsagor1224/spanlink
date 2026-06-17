<template>
  <section id="how" class="how-section">
    <div class="inner">
      <div class="head">
        <span class="section-tag">🗺 How It Works</span>
        <h2 class="section-title" style="max-width:100%;text-align:center">Three steps. Done.</h2>
        <p class="section-sub" style="text-align:center;margin:0 auto">No learning curve. No setup. Just results.</p>
      </div>

      <div class="steps-row">
        <div class="step" v-for="(step, i) in steps" :key="step.title">
          <div class="step-num">{{ i + 1 }}</div>
          <div class="step-title">{{ step.title }}</div>
          <div class="step-desc">{{ step.desc }}</div>
          <div class="step-connector" v-if="i < steps.length - 1"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: 'Paste Your URL',
    desc:  'Copy any long link from your browser and paste it into the input box above.',
  },
  {
    title: 'Customize (Optional)',
    desc:  'Add a custom alias to make your link recognizable and on-brand.',
  },
  {
    title: 'Share & Track',
    desc:  'Copy your short link, share it anywhere, and watch clicks roll in with live analytics.',
  },
]
</script>

<style scoped>
.how-section {
  background: var(--card);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 80px 5vw;
}
.inner { max-width: 1100px; margin: 0 auto; }
.head { text-align: center; }

.steps-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 32px; margin-top: 48px;
  position: relative;
}
.step { text-align: center; padding: 0 16px; position: relative; }
.step-num {
  width: 52px; height: 52px; border-radius: 50%;
  background: linear-gradient(135deg, var(--violet), var(--cyan));
  color: white;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.1rem;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 20px;
  box-shadow: 0 4px 16px rgba(108,59,255,0.3);
}
.step-title {
  font-family: 'Syne', sans-serif; font-weight: 700;
  font-size: 1rem; margin-bottom: 8px;
}
.step-desc { font-size: 0.85rem; color: var(--muted); }
</style>
