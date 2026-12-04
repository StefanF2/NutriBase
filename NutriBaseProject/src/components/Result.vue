<script setup>
const props = defineProps({
  id: String,
  title: String,
  image: String,
});
</script>

<template>
  <RouterLink style="text-decoration: none" :to="'/productinfo/' + props.id">
    <button class="results__item">
      <img
          v-if="props.image"
          class="results__image"
          :src="props.image"
          :alt="props.title"
      />
      <div class="results__title">
        {{ props.title }}
      </div>
    </button>
  </RouterLink>
</template>

<style scoped>
.results__item {
  position: relative;
  width: 200px;
  height: 240px;

  border: 3px solid black;
  box-sizing: border-box;
  background-color: white;
  cursor: pointer;
  border-radius: 1rem;
  overflow: hidden;
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: 0.2s;
}

.results__item:hover {
  transform: scale(1.01);
  box-shadow: 5px 5px 5px 5px rgba(0, 0, 0, 0.3);
}

/* Bild füllt die Karte, nichts wird abgeschnitten */
.results__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: filter 0.2s;
}

.results__item:hover .results__image {
  filter: blur(4px);
}

/* Titel: standardmässig unsichtbar, beim Hover sichtbar */
.results__title {
  position: relative;
  z-index: 1;
  max-width: 100%;
  padding: 5px 10px;
  box-sizing: border-box;

  font-size: 1.5rem;
  font-family: "Century Gothic", Helvetica, sans-serif;
  font-weight: bold;
  text-align: center;
  overflow-wrap: anywhere;

  color: white;
  -webkit-text-stroke: 4px black;
  paint-order: stroke fill;

  opacity: 0;
  transition: opacity 0.2s;
}

.results__item:hover .results__title,
.results__item:focus-visible .results__title {
  opacity: 1;
}

.results__item:focus-visible .results__image {
  filter: blur(4px);
}
</style>