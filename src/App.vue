<script setup>
import ReservasView from './views/ReservasView.vue'
</script>

<template>
  <header class="site-header">
    <div class="wrap">
      <h1>Reserva de espacios</h1>
      <p>Elige un espacio, escoge un horario libre y confirma tu cita.</p>
    </div>
  </header>
  <main class="wrap">
    <ReservasView />
  </main>
  <footer class="wrap site-footer">Proyecto Vue 3 + Vite · datos desde JSON asíncrono</footer>
</template>
