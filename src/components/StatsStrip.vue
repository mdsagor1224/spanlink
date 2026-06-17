<template>
  <div class="stats-strip">
    <div class="stat-item" v-for="stat in stats" :key="stat.label">
      <div class="stat-number grad-text">{{ stat.number }}</div>
      <div class="stat-label">{{ stat.label }}</div>
    </div>
  </div>
</template>

<script setup>
const stats = [
  { number: '24M+',   label: 'Links Shortened'   },
  { number: '180+',   label: 'Countries Served'   },
  { number: '99.9%',  label: 'Uptime'             },
  { number: '<50ms',  label: 'Avg Redirect Speed' },
]
</script>

<style scoped>
.stats-strip {
  display: flex; justify-content: center;
  gap: 40px; flex-wrap: wrap;
  padding: 40px 5vw;
  background: var(--card);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.stat-item { text-align: center; }
.stat-number {
  font-family: 'Syne', sans-serif;
  font-size: 2rem; font-weight: 800;
}
.stat-label {
  font-size: 0.8rem; color: var(--muted);
  font-weight: 500; margin-top: 2px;
}
@media (max-width: 480px) { .stats-strip { gap: 24px; } }
</style>
