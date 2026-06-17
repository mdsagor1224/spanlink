<template>
  <div class="shortener-box">
    <!-- Input row -->
    <div class="input-row">
      <input
        v-model="longUrl"
        class="url-input"
        type="url"
        placeholder="Paste your long URL here… https://example.com/very/long/path"
        @keydown.enter="handleShorten"
        :disabled="isLoading"
      />
      <button class="btn-shorten" @click="handleShorten" :disabled="isLoading">
        <svg v-if="!isLoading" width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
        <span class="spinner" v-if="isLoading"></span>
        {{ isLoading ? 'Shortening…' : 'Shorten' }}
      </button>
    </div>

    <!-- Error -->
    <Transition name="fade">
      <p class="error-msg" v-if="error">{{ error }}</p>
    </Transition>

    <!-- Divider -->
    <div class="divider-row">
      <div class="divider-line"></div>
      <span class="divider-label">Custom alias (optional)</span>
      <div class="divider-line"></div>
    </div>

    <!-- Custom alias -->
    <div class="custom-row">
      <div class="custom-prefix">snplink.io/</div>
      <input
        v-model="alias"
        class="custom-input"
        type="text"
        placeholder="my-brand"
        maxlength="30"
        @keydown.enter="handleShorten"
      />
    </div>

    <!-- Result -->
    <Transition name="slide-up">
      <div class="result-card" v-if="showResult">
        <div class="result-label">✨ Your short link is ready!</div>
        <div class="result-link-row">
          <span class="result-url">{{ shortUrl }}</span>
          <button
            class="btn-copy"
            :class="{ copied: isCopied }"
            @click="copyLink"
          >
            {{ isCopied ? 'Copied!' : 'Copy' }}
          </button>
        </div>
        <div class="result-meta">
          <span>📊 0 clicks</span>
          <span>📅 Expires: Never</span>
          <span>🔗 Original saved</span>
        </div>
        <button class="btn-shorten-another" @click="reset">Shorten another →</button>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useShortener } from '@/composables/useShortener'

const emit = defineEmits(['shortened'])

const { longUrl, alias, shortUrl, isLoading, showResult, error, shorten, reset } = useShortener()

const isCopied = ref(false)

async function handleShorten() {
  await shorten()
  if (showResult.value) emit('shortened', shortUrl.value)
}

async function copyLink() {
  await navigator.clipboard.writeText(shortUrl.value)
  isCopied.value = true
  emit('copied')
  setTimeout(() => { isCopied.value = false }, 2500)
}
</script>

<style scoped>
.shortener-box {
  width: 100%; max-width: 720px; margin: 0 auto;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 24px; padding: 32px;
  box-shadow: 0 8px 64px rgba(108,59,255,0.12), 0 2px 16px rgba(0,0,0,0.06);
}

.input-row { display: flex; gap: 12px; flex-wrap: wrap; }

.url-input {
  flex: 1; min-width: 0; height: 54px;
  border: 1.5px solid var(--border); border-radius: 12px;
  padding: 0 18px; font-size: 0.95rem;
  font-family: 'Inter', sans-serif; color: var(--ink);
  background: var(--surface); outline: none;
  transition: border-color .2s, box-shadow .2s;
}
.url-input::placeholder { color: #B0AEBF; }
.url-input:focus {
  border-color: var(--violet);
  box-shadow: 0 0 0 4px var(--violet-glow);
}
.url-input:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-shorten {
  height: 54px; padding: 0 28px;
  background: linear-gradient(135deg, var(--violet), var(--violet-light));
  color: white; border: none; border-radius: 12px;
  font-size: 0.95rem; font-weight: 700; font-family: 'Syne', sans-serif;
  cursor: pointer; white-space: nowrap;
  display: flex; align-items: center; gap: 8px;
  transition: transform .15s, box-shadow .2s, opacity .2s;
  box-shadow: 0 4px 20px rgba(108,59,255,0.35);
}
.btn-shorten:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(108,59,255,0.45);
}
.btn-shorten:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }

.spinner {
  width: 16px; height: 16px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: white; border-radius: 50%;
  animation: spin .7s linear infinite;
  flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }

.error-msg {
  margin-top: 10px; font-size: 0.85rem;
  color: #E53E3E; font-weight: 500;
}

.divider-row {
  display: flex; align-items: center; gap: 12px; margin: 20px 0;
}
.divider-line { flex: 1; height: 1px; background: var(--border); }
.divider-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; }

.custom-row { display: flex; gap: 12px; flex-wrap: wrap; }
.custom-prefix {
  font-size: 0.85rem; color: var(--muted);
  background: var(--surface); padding: 0 14px;
  height: 44px; display: flex; align-items: center;
  border: 1.5px solid var(--border); border-radius: 10px;
  white-space: nowrap; font-weight: 500;
}
.custom-input {
  flex: 1; height: 44px;
  border: 1.5px solid var(--border); border-radius: 10px;
  padding: 0 14px; font-size: 0.88rem;
  font-family: 'Inter', sans-serif; color: var(--ink);
  background: var(--surface); outline: none;
  transition: border-color .2s, box-shadow .2s;
}
.custom-input::placeholder { color: #B0AEBF; }
.custom-input:focus {
  border-color: var(--violet);
  box-shadow: 0 0 0 3px var(--violet-glow);
}

/* Result */
.result-card {
  margin-top: 20px;
  background: linear-gradient(135deg, rgba(108,59,255,0.06), rgba(0,212,255,0.06));
  border: 1px solid rgba(108,59,255,0.2);
  border-radius: 14px; padding: 20px;
}
.result-label {
  font-size: 0.75rem; font-weight: 700; color: var(--violet);
  text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px;
}
.result-link-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.result-url {
  flex: 1; font-size: 1rem; font-weight: 700;
  color: var(--violet); word-break: break-all;
  font-family: 'Syne', sans-serif;
}
.btn-copy {
  height: 38px; padding: 0 18px;
  border: 1.5px solid var(--violet); border-radius: 8px;
  background: transparent; color: var(--violet);
  font-size: 0.83rem; font-weight: 600; cursor: pointer;
  transition: background .2s, color .2s;
  white-space: nowrap;
}
.btn-copy:hover { background: var(--violet); color: white; }
.btn-copy.copied {
  background: var(--success); border-color: var(--success); color: white;
}
.result-meta {
  margin-top: 12px; font-size: 0.78rem; color: var(--muted);
  display: flex; gap: 16px; flex-wrap: wrap;
}
.btn-shorten-another {
  margin-top: 14px; background: none; border: none;
  color: var(--violet); font-size: 0.83rem; font-weight: 600;
  cursor: pointer; padding: 0; text-decoration: underline;
  font-family: 'Inter', sans-serif;
}

/* Transitions */
.slide-up-enter-active { animation: slideUp .3s ease; }
.slide-up-leave-active { animation: slideUp .2s ease reverse; }
.fade-enter-active, .fade-leave-active { transition: opacity .25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 640px) {
  .shortener-box { padding: 22px 18px; }
  .input-row { flex-direction: column; }
  .btn-shorten { width: 100%; justify-content: center; }
  .custom-row { flex-direction: column; }
  .custom-prefix { justify-content: center; }
}
</style>
