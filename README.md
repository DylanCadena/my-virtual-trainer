# 🏋️ My Virtual Trainer

App para registrar y seguir el progreso de tus entrenamientos personales. Construida con Vue 3, TypeScript y Firebase.

🌐 **Demo:** [my-virtual-trainer-fadfb.web.app](https://my-virtual-trainer-fadfb.web.app)

---

## ¿Qué puedes hacer?

- Registrar entrenamientos con fecha, duración y distancia
- Editarlos o eliminarlos cuando quieras
- Ver el historial actualizado en tiempo real

---

## Requisitos previos

- Node.js 18 o superior
- Una cuenta en [Firebase](https://firebase.google.com) con un proyecto creado
- Firebase CLI instalado: `npm install -g firebase-tools`

---

## Instalación

1. Clona el repo e instala dependencias
```bash
   git clone https://github.com/DylanCadena/my-virtual-trainer.git
   cd my-virtual-trainer
   npm install
```

2. Crea tu archivo de entorno
```bash
   cp .env.example .env.local
```
   Llena `.env.local` con tus credenciales de Firebase:
```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
```

3. Levanta el proyecto
```bash
   npm run dev
```

---

## Deploy
```bash
npm run build
firebase deploy
```

Firebase generará una URL pública donde quedará disponible la app.