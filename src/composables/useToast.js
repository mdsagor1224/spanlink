import { ref } from 'vue'

export function useToast() {
  const visible  = ref(false)
  const message  = ref('')
  let   timer    = null

  function showToast(msg) {
    message.value = msg
    visible.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { visible.value = false }, 2800)
  }

  return { visible, message, showToast }
}
