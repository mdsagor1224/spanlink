import { ref } from 'vue'

export function useShortener() {
  const longUrl    = ref('')
  const alias      = ref('')
  const shortUrl   = ref('')
  const isLoading  = ref(false)
  const showResult = ref(false)
  const error      = ref('')

  function isValidUrl(str) {
    try {
      let u = str
      if (!u.startsWith('http')) u = 'https://' + u
      const url = new URL(u)
      return url.protocol === 'http:' || url.protocol === 'https:'
    } catch {
      return false
    }
  }

  function generateAlias() {
    return alias.value.trim().replace(/[^a-zA-Z0-9\-_]/g, '') ||
      Math.random().toString(36).slice(2, 8)
  }

  async function shorten() {
    error.value = ''
    if (!longUrl.value.trim()) {
      error.value = '⚠️ Please paste a URL first.'
      return
    }
    if (!isValidUrl(longUrl.value.trim())) {
      error.value = '⚠️ Please enter a valid URL (http/https).'
      return
    }

    isLoading.value  = true
    showResult.value = false

    // Simulate async API call (replace with real fetch in production)
    await new Promise(r => setTimeout(r, 650))

    const slug = generateAlias()
    shortUrl.value   = `https://snplink.io/${slug}`
    isLoading.value  = false
    showResult.value = true
  }

  function reset() {
    longUrl.value    = ''
    alias.value      = ''
    shortUrl.value   = ''
    showResult.value = false
    error.value      = ''
  }

  return {
    longUrl, alias, shortUrl,
    isLoading, showResult, error,
    shorten, reset
  }
}
