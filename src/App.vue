<!-- src/App.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import EntrenamientoForm from './components/EntrenamientoForm.vue'
import EntrenamientoList from './components/EntrenamientoList.vue'
import type { Entrenamiento } from './types/Entrenamiento'

const entrenamientoEditar = ref<Entrenamiento | null>(null)

function manejarEditar(entrenamiento: Entrenamiento) {
  entrenamientoEditar.value = entrenamiento
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function manejarGuardado() {
  entrenamientoEditar.value = null
}

function manejarCancelar() {
  entrenamientoEditar.value = null
}
</script>

<template>
  <div class="app">
    <header>
      <h1>🏋️ My Virtual Trainer</h1>
      <p>Registra y sigue el progreso de tus entrenamientos</p>
    </header>

    <main>
      <EntrenamientoForm
        :entrenamientoEditar="entrenamientoEditar"
        @guardado="manejarGuardado"
        @cancelar="manejarCancelar"
      />

      <EntrenamientoList
        @editar="manejarEditar"
      />
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: #11111b;
  color: #cdd6f4;
  font-family: 'Segoe UI', sans-serif;
  min-height: 100vh;
}

.app {
  max-width: 700px;
  margin: 0 auto;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

header {
  text-align: center;
}

header h1 {
  font-size: 2rem;
  color: #89b4fa;
}

header p {
  color: #a6adc8;
  margin-top: 0.4rem;
  font-size: 0.95rem;
}

main {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
}
</style>
