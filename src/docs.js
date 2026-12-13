import { createApp } from 'vue'
import 'boxicons/css/boxicons.min.css'
import './styles/main.css'
import Docs from './Docs.vue'
import { useTheme } from './composables/useTheme'

useTheme().initTheme()
createApp(Docs).mount('#app')
