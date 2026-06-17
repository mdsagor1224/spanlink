<template>
  <section id="pricing" class="pricing-section">
    <div class="inner">
      <span class="section-tag">💎 Pricing</span>
      <h2 class="section-title">Start free. Scale when ready.</h2>
      <p class="section-sub">No hidden fees. Cancel anytime. All plans include our core shortening engine.</p>

      <div class="plans-grid">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="plan-card"
          :class="{ featured: plan.featured }"
        >
          <span v-if="plan.badge" class="plan-badge">{{ plan.badge }}</span>
          <div class="plan-name">{{ plan.name }}</div>
          <div class="plan-price">
            {{ plan.price }}<span v-if="plan.period">/{{ plan.period }}</span>
          </div>
          <div class="plan-sub">{{ plan.sub }}</div>
          <ul class="plan-features">
            <li
              v-for="feat in plan.features"
              :key="feat.text"
              :class="{ no: !feat.included }"
            >{{ feat.text }}</li>
          </ul>
          <button
            class="btn-plan"
            :class="{ featured: plan.featured }"
          >{{ plan.cta }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const plans = [
  {
    name: 'Free', price: '$0', period: null,
    sub: 'forever, no card needed',
    featured: false, badge: null, cta: 'Start for Free',
    features: [
      { text: '50 links/month',     included: true  },
      { text: 'Basic click stats',  included: true  },
      { text: 'QR code download',   included: true  },
      { text: 'Custom alias',       included: false },
      { text: 'Link expiry',        included: false },
      { text: 'API access',         included: false },
    ],
  },
  {
    name: 'Pro', price: '$7', period: 'mo',
    sub: 'billed monthly · cancel anytime',
    featured: true, badge: 'Popular', cta: 'Get Pro',
    features: [
      { text: 'Unlimited links',            included: true },
      { text: 'Advanced analytics',         included: true },
      { text: 'QR code + custom color',     included: true },
      { text: 'Custom aliases',             included: true },
      { text: 'Link expiry & passwords',    included: true },
      { text: 'API access (1000 req/day)',  included: true },
    ],
  },
  {
    name: 'Team', price: '$24', period: 'mo',
    sub: 'up to 10 members',
    featured: false, badge: null, cta: 'Contact Sales',
    features: [
      { text: 'Everything in Pro',  included: true },
      { text: 'Team dashboard',     included: true },
      { text: 'Branded domain',     included: true },
      { text: 'Priority support',   included: true },
      { text: 'Unlimited API',      included: true },
      { text: 'SSO login',          included: true },
    ],
  },
]
</script>

<style scoped>
.pricing-section { padding: 80px 5vw; }
.inner { max-width: 1100px; margin: 0 auto; }

.plans-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 24px; margin-top: 48px;
}
.plan-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius); padding: 32px;
  position: relative; overflow: hidden;
  transition: transform .2s, box-shadow .2s;
}
.plan-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(108,59,255,0.12); }
.plan-card.featured {
  border-color: var(--violet);
  box-shadow: 0 8px 40px rgba(108,59,255,0.18);
}

.plan-badge {
  position: absolute; top: 20px; right: 20px;
  background: linear-gradient(135deg, var(--violet), var(--pink));
  color: white; font-size: 0.7rem; font-weight: 700;
  padding: 4px 12px; border-radius: 50px;
  letter-spacing: .06em; text-transform: uppercase;
}
.plan-name {
  font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.85rem;
  color: var(--muted); text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px;
}
.plan-price {
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 2.8rem; line-height: 1;
}
.plan-price span { font-size: 1rem; font-weight: 500; color: var(--muted); }
.plan-sub { font-size: 0.8rem; color: var(--muted); margin: 4px 0 24px; }

.plan-features { list-style: none; margin-bottom: 28px; display: flex; flex-direction: column; gap: 10px; }
.plan-features li {
  font-size: 0.88rem; display: flex; align-items: center; gap: 10px;
}
.plan-features li::before { content: "✓"; color: var(--violet); font-weight: 700; flex-shrink: 0; }
.plan-features li.no::before { content: "✕"; color: #CCC; }
.plan-features li.no { color: var(--muted); }

.btn-plan {
  width: 100%; height: 46px; border-radius: 10px;
  font-size: 0.9rem; font-weight: 700; font-family: 'Syne', sans-serif;
  cursor: pointer; transition: all .2s;
  border: 1.5px solid var(--border); background: transparent; color: var(--ink);
}
.btn-plan:hover { border-color: var(--violet); color: var(--violet); }
.btn-plan.featured {
  background: linear-gradient(135deg, var(--violet), var(--violet-light));
  border-color: transparent; color: white;
  box-shadow: 0 4px 20px rgba(108,59,255,0.35);
}
.btn-plan.featured:hover {
  box-shadow: 0 8px 28px rgba(108,59,255,0.45);
  transform: translateY(-1px);
}
</style>
