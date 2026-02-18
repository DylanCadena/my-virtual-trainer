<!-- src/components/EntrenamientoList.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
  query,
  orderBy
} from 'firebase/firestore'
import { db } from '../firebase/firebase'
import type { Entrenamiento } from '../types/Entrenamiento'

const emit = defineEmits<{
  (e: 'editar', entrenamiento: Entrenamiento): void
}>()

const entrenamientos = ref<Entrenamiento[]>([])
const cargando = ref(true)
const error = ref('')

// Guarda la función para desuscribirse cuando el componente se destruya
let desuscribir: (() => void) | null = null

onMounted(() => {
  const q = query(
    collection(db, 'entrenamientos'),
    orderBy('fecha', 'desc')
  )

  desuscribir = onSnapshot(
    q,
    (snapshot) => {
      entrenamientos.value = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })) as Entrenamiento[]
      cargando.value = false
    },
    (err) => {
      error.value = 'Error al cargar los entrenamientos.'
      cargando.value = false
      console.error(err)
    }
  )
})

onUnmounted(() => {
  desuscribir?.()
})

async function eliminar(id: string) {
  const confirmar = window.confirm('¿Seguro que deseas eliminar este entrenamiento?')
  if (!confirmar) return

  try {
    await deleteDoc(doc(db, 'entrenamientos', id))
  } catch (e) {
    alert('Error al eliminar. Intenta de nuevo.')
    console.error(e)
  }
}

function formatearFecha(fecha: string): string {
  const [anio, mes, dia] = fecha.split('-')
  return `${dia}/${mes}/${anio}`
}
</script>

<template>
  <div class="lista-container">
    <h2>📋 Historial de entrenamientos</h2>

    <p v-if="cargando" class="estado">Cargando...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="entrenamientos.length === 0" class="estado">
      No hay entrenamientos registrados aún.
    </p>

    <div v-else class="lista">
      <div
        v-for="entrenamiento in entrenamientos"
        :key="entrenamiento.id"
        class="card"
      >
        <div class="card-info">
          <span class="fecha">📅 {{ formatearFecha(entrenamiento.fecha) }}</span>
          <span>⏱️ {{ entrenamiento.duracion }} min</span>
          <span>📍 {{ entrenamiento.distancia }} km</span>
        </div>

        <div class="card-acciones">
          <button
            class="btn-icono"
            title="Editar"
            @click="emit('editar', entrenamiento)"
          >
            ✏️
          </button>
          <button
            class="btn-icono btn-eliminar"
            title="Eliminar"
            @click="eliminar(entrenamiento.id!)"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lista-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 600px;
}

h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #cdd6f4;
}

.estado {
  color: #a6adc8;
  font-size: 0.9rem;
}

.error {
  color: #f38ba8;
  font-size: 0.9rem;
}

.lista {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card {
  background: #1e1e2e;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #313244;
  transition: border-color 0.2s;
}

.card:hover {
  border-color: #89b4fa;
}

.card-info {
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  color: #cdd6f4;
  font-size: 0.95rem;
}

.fecha {
  font-weight: bold;
  color: #89b4fa;
}

.card-acciones {
  display: flex;
  gap: 0.5rem;
}

.btn-icono {
  background: transparent;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 0.3rem 0.4rem;
  border-radius: 6px;
  transition: background 0.2s;
}

.btn-icono:hover {
  background: #313244;
}

.btn-eliminar:hover {
  background: #3b1f2b;
}
</style>