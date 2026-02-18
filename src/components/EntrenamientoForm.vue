<!-- src/components/EntrenamientoForm.vue -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase/firebase'
import type { Entrenamiento } from '../types/Entrenamiento'

// Props y emits
const props = defineProps<{
  entrenamientoEditar?: Entrenamiento | null
}>()

const emit = defineEmits<{
  (e: 'guardado'): void
  (e: 'cancelar'): void
}>()

// Estado del formulario
const fecha = ref('')
const duracion = ref<number | ''>('')
const distancia = ref<number | ''>('')
const cargando = ref(false)
const error = ref('')

// Si llega un entrenamiento para editar, carga sus datos en el formulario
watch(
  () => props.entrenamientoEditar,
  (entrenamiento) => {
    if (entrenamiento) {
      fecha.value = entrenamiento.fecha
      duracion.value = entrenamiento.duracion
      distancia.value = entrenamiento.distancia
    } else {
      limpiarFormulario()
    }
  },
  { immediate: true }
)

const esModoEdicion = () => !!props.entrenamientoEditar?.id

function limpiarFormulario() {
  fecha.value = ''
  duracion.value = ''
  distancia.value = ''
  error.value = ''
}

async function guardar() {
  // Validación básica
  if (!fecha.value || duracion.value === '' || distancia.value === '') {
    error.value = 'Todos los campos son obligatorios.'
    return
  }

  cargando.value = true
  error.value = ''

  try {
    const datos: Omit<Entrenamiento, 'id'> = {
      fecha: fecha.value,
      duracion: Number(duracion.value),
      distancia: Number(distancia.value)
    }

    if (esModoEdicion()) {
      // Editar documento existente
      const ref = doc(db, 'entrenamientos', props.entrenamientoEditar!.id!)
      await updateDoc(ref, datos)
    } else {
      // Crear nuevo documento
      await addDoc(collection(db, 'entrenamientos'), datos)
    }

    limpiarFormulario()
    emit('guardado')
  } catch (e) {
    error.value = 'Ocurrió un error al guardar. Intenta de nuevo.'
    console.error(e)
  } finally {
    cargando.value = false
  }
}

function cancelar() {
  limpiarFormulario()
  emit('cancelar')
}
</script>

<template>
  <div class="form-container">
    <h2>{{ esModoEdicion() ? '✏️ Editar entrenamiento' : '➕ Nuevo entrenamiento' }}</h2>

    <div class="campo">
      <label for="fecha">Fecha</label>
      <input id="fecha" type="date" v-model="fecha" />
    </div>

    <div class="campo">
      <label for="duracion">Duración (minutos)</label>
      <input id="duracion" type="number" min="1" v-model="duracion" placeholder="ej. 45" />
    </div>

    <div class="campo">
      <label for="distancia">Distancia (km)</label>
      <input id="distancia" type="number" min="0" step="0.1" v-model="distancia" placeholder="ej. 5.5" />
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="botones">
      <button @click="guardar" :disabled="cargando">
        {{ cargando ? 'Guardando...' : esModoEdicion() ? 'Actualizar' : 'Guardar' }}
      </button>
      <button @click="cancelar" class="btn-cancelar" :disabled="cargando">
        Cancelar
      </button>
    </div>
  </div>
</template>

<style scoped>
.form-container {
  background: #1e1e2e;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
}

h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #cdd6f4;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

label {
  font-size: 0.85rem;
  color: #a6adc8;
}

input {
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  border: 1px solid #45475a;
  background: #313244;
  color: #cdd6f4;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #89b4fa;
}

.error {
  color: #f38ba8;
  font-size: 0.85rem;
  margin: 0;
}

.botones {
  display: flex;
  gap: 0.75rem;
}

button {
  flex: 1;
  padding: 0.6rem;
  border-radius: 8px;
  border: none;
  background: #89b4fa;
  color: #1e1e2e;
  font-weight: bold;
  cursor: pointer;
  transition: opacity 0.2s;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-cancelar {
  background: #45475a;
  color: #cdd6f4;
}
</style>