import { createApp } from 'vue'
import 'boxicons/css/boxicons.min.css'
import './styles/main.css'
import App from './App.vue'
import { useTheme } from './composables/useTheme'
import { initEffects } from './composables/useEffects'

useTheme().initTheme()
createApp(App).mount('#app')
initEffects()
