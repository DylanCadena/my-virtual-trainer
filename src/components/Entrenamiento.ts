// src/types/Entrenamiento.ts
export interface Entrenamiento {
  id?: string        // opcional porque Firebase lo genera automáticamente
  fecha: string      // formato ISO: "2024-01-15"
  duracion: number   // en minutos
  distancia: number  // en kilómetros
}