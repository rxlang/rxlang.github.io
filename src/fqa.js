import { createApp } from 'vue'
import 'boxicons/css/boxicons.min.css'
import './styles/main.css'
import Fqa from './Fqa.vue'
import { useTheme } from './composables/useTheme'

useTheme().initTheme()
createApp(Fqa).mount('#app')
