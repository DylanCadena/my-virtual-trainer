# 🏋️ My Virtual Trainer

App para registrar y seguir el progreso de tus entrenamientos personales. Construida con Vue 3, TypeScript y Firebase.

🌐 **Demo:** [my-virtual-trainer-fadfb.web.app](https://my-virtual-trainer-fadfb.web.app)

---

## ¿Qué puedes hacer?

- Registrar entrenamientos con fecha, duración y distancia
- Editarlos o eliminarlos cuando quieras
- Ver el historial actualizado en tiempo real

---

## Tecnologías usadas

- Vue 3 + TypeScript
- Vite
- Firebase Firestore + Hosting

---

## Correr el proyecto localmente

1. Clona el repositorio e instala dependencias
```bash
   git clone https://github.com/DylanCadena/my-virtual-trainer.git
   cd my-virtual-trainer
   npm install
```

2. Crea tu archivo de entorno
```bash
   cp .env.example .env.local
```
   Llena `.env.local` con tus credenciales de Firebase.

3. Levanta el proyecto
```bash
   npm run dev
```