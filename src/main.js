import { createApp } from 'vue'
import 'boxicons/css/boxicons.min.css'
import './styles/main.css'
import App from './App.vue'
import { useTheme } from './composables/useTheme'

// 首屏先应用主题，避免闪烁
useTheme().initTheme()

createApp(App).mount('#app')
