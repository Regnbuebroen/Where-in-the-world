import '@/assets/styles/sass/index.scss'

import App from './App.vue'

const app = createApp(App)

const pinia = createPinia()

app.use(pinia)

app.use(router)

app.mount('#app')