<script setup>
import Navbar from './components/Navbar.vue'
import Footer from "./components/Footer.vue";


</script>

<template>
  <div class="container">
  <Navbar />
    <main>
   </main>
  <Footer />
  </div>
</template>

<style scoped>
html,
body,
.container {
  min-height: 100%;
  margin: 0;
}
.container {
  min-height: 120vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
