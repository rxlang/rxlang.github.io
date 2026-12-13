import { ref } from 'vue'

const STORAGE_KEY = 'rxlang-theme'
const theme = ref('dark')

export function useTheme() {
  function apply(next) {
    theme.value = next
    const root = document.documentElement
    root.setAttribute('data-color-mode', next)
    root.setAttribute('data-theme', next === 'dark' ? 'primer-dark' : 'primer-light')
    try { localStorage.setItem(STORAGE_KEY, next) } catch (_) { /* 隐私模式下忽略 */ }
  }

  function initTheme() {
    let saved = 'dark'
    try { saved = localStorage.getItem(STORAGE_KEY) || 'dark' } catch (_) { /* noop */ }
    apply(saved === 'light' ? 'light' : 'dark')
  }

  function toggleTheme() {
    apply(theme.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, initTheme, toggleTheme }
}
