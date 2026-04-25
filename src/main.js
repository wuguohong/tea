import { createApp } from 'vue'
import App from './App.vue'
import 'uno.css'
import './assets/styles/main.css'

// Build 模式下 renderChunk 不传 safelist: true，需在源码嵌入让扫描器提取
const __safelist = 'hover:bg-tea-green-dark hover:text-tea-green-dark hover:text-tea-gold-light'

createApp(App).mount('#app')
