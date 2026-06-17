<template>
  <footer>
    <div class="footer-top">
      <div class="footer-brand">
        <a class="logo" href="#">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
          </div>
          SnapLink
        </a>
        <p>Fast, free URL shortening for creators and businesses worldwide.</p>
      </div>

      <div class="footer-col" v-for="col in columns" :key="col.title">
        <h4>{{ col.title }}</h4>
        <ul>
          <li v-for="link in col.links" :key="link"><a href="#">{{ link }}</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2025 SnapLink. All rights reserved.</span>
      <span>
        <a href="#">Twitter</a> ·
        <a href="#">GitHub</a> ·
        <a href="#">LinkedIn</a>
      </span>
    </div>
  </footer>
</template>

<script setup>
const columns = [
  { title: 'Product', links: ['URL Shortener', 'QR Code Generator', 'Link Analytics', 'API'] },
  { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
  { title: 'Legal',   links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'] },
]
</script>

<style scoped>
footer {
  background: var(--ink);
  color: rgba(255,255,255,0.6);
  padding: 48px 5vw 32px;
}
.footer-top {
  display: flex; justify-content: space-between;
  flex-wrap: wrap; gap: 32px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  margin-bottom: 24px;
}
.logo {
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.2rem;
  color: white; text-decoration: none;
  display: inline-flex; align-items: center; gap: 8px; margin-bottom: 12px;
}
.logo-icon {
  width: 30px; height: 30px;
  background: linear-gradient(135deg, var(--violet), var(--cyan));
  border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
}
.logo-icon svg { width: 16px; height: 16px; }
.footer-brand p { font-size: 0.85rem; max-width: 220px; line-height: 1.7; }

.footer-col h4 {
  color: white; font-family: 'Syne', sans-serif;
  font-size: 0.8rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .08em; margin-bottom: 14px;
}
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.footer-col ul li a {
  color: rgba(255,255,255,0.5); font-size: 0.85rem;
  text-decoration: none; transition: color .2s;
}
.footer-col ul li a:hover { color: white; }

.footer-bottom {
  display: flex; justify-content: space-between;
  align-items: center; flex-wrap: wrap; gap: 12px;
  font-size: 0.78rem;
}
.footer-bottom a { color: rgba(255,255,255,0.4); text-decoration: none; }
.footer-bottom a:hover { color: white; }

@media (max-width: 640px) { .footer-top { flex-direction: column; } }
</style>
