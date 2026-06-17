<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <a class="logo" href="#">
      <div class="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
        </svg>
      </div>
      SnapLink
    </a>

    <div class="nav-links">
      <a href="#features">Features</a>
      <a href="#how">How It Works</a>
      <a href="#pricing">Pricing</a>
      <a href="#" class="btn-nav">Get Started Free</a>
    </div>

    <button class="hamburger" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
      <span :class="{ open: menuOpen }"></span>
      <span :class="{ open: menuOpen }"></span>
      <span :class="{ open: menuOpen }"></span>
    </button>
  </nav>

  <Transition name="slide-down">
    <div class="mobile-nav" v-if="menuOpen">
      <a href="#features" @click="menuOpen = false">Features</a>
      <a href="#how"      @click="menuOpen = false">How It Works</a>
      <a href="#pricing"  @click="menuOpen = false">Pricing</a>
      <a href="#" class="mobile-cta">Get Started Free →</a>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const menuOpen  = ref(false)
const isScrolled = ref(false)

function onScroll() { isScrolled.value = window.scrollY > 20 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 5vw;
  height: 64px;
  background: rgba(247, 246, 255, 0.82);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--border);
  transition: box-shadow .3s;
}
.navbar.scrolled { box-shadow: 0 4px 24px rgba(108,59,255,0.08); }

.logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: 1.35rem;
  color: var(--ink); text-decoration: none;
  display: flex; align-items: center; gap: 8px;
}
.logo-icon {
  width: 32px; height: 32px;
  background: linear-gradient(135deg, var(--violet), var(--cyan));
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
}
.logo-icon svg { width: 18px; height: 18px; }

.nav-links { display: flex; align-items: center; gap: 28px; }
.nav-links a {
  font-size: 0.9rem; font-weight: 500; color: var(--muted);
  text-decoration: none; transition: color .2s;
}
.nav-links a:hover { color: var(--violet); }

.btn-nav {
  background: var(--violet) !important;
  color: white !important;
  padding: 8px 20px !important;
  border-radius: 50px;
  font-weight: 600 !important;
  font-size: 0.85rem !important;
  transition: background .2s, transform .15s !important;
}
.btn-nav:hover { background: var(--violet-light) !important; transform: translateY(-1px); }

.hamburger {
  display: none; background: none; border: none; cursor: pointer;
  flex-direction: column; gap: 5px; padding: 4px;
}
.hamburger span {
  display: block; width: 24px; height: 2px;
  background: var(--ink); border-radius: 2px; transition: .3s;
}

/* Mobile nav */
.mobile-nav {
  position: fixed; top: 64px; left: 0; right: 0; z-index: 99;
  background: var(--card);
  border-bottom: 1px solid var(--border);
  padding: 20px 5vw;
  display: flex; flex-direction: column; gap: 16px;
}
.mobile-nav a {
  font-size: 1rem; font-weight: 500; color: var(--ink);
  text-decoration: none;
}
.mobile-cta { color: var(--violet) !important; font-weight: 700 !important; }

.slide-down-enter-active,
.slide-down-leave-active { transition: all .25s ease; }
.slide-down-enter-from,
.slide-down-leave-to { opacity: 0; transform: translateY(-12px); }

@media (max-width: 640px) {
  .nav-links { display: none; }
  .hamburger { display: flex; }
}
</style>
