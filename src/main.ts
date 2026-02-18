import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { db } from './firebase/firebase'

console.log('Firestore conectado:', db)
createApp(App).mount('#app')
