import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

const pinia = createPinia()

const app = createApp(App)

const modules = import.meta.glob('@/components/base/*.vue', { eager: true })

Object.entries(modules).forEach(([path, definition]) => {
    const name = path.split('/').pop()!.replace('.vue', '')

    app.component(name, (definition as any).default)
  })

app.use(router).use(pinia).mount('#app')
