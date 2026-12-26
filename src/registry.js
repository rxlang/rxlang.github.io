import { createApp } from 'vue'
import 'boxicons/css/boxicons.min.css'
import './styles/main.css'
import RegistryDocs from './RegistryDocs.vue'
import { useTheme } from './composables/useTheme'
import { initEffects } from './composables/useEffects'

useTheme().initTheme()
createApp(RegistryDocs).mount('#app')
initEffects()
