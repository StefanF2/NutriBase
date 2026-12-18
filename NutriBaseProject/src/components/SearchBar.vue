<script setup>
import FilterMenu from "./FilterMenu.vue";

// Suchleiste + Filter in einer Komponente
// Benutzung: <SearchBar v-model="text" :filter="filter" @search="suchen" />  (":filter" ist optional)
defineProps({
  modelValue: { type: String, default: "" },
  placeholder: { type: String, default: "Search..." },
  loading: { type: Boolean, default: false },
  // reaktives Filter-Objekt aus useProductFilter(); ohne Filter wird kein Filter-Button angezeigt
  filter: { type: Object, default: null }
});

defineEmits(["update:modelValue", "search"]);
</script>

<template>
  <div class="searchbar-row">
    <div class="searchbar">
      <input
          class="searchbar__input"
          type="search"
          :placeholder="placeholder"
          :value="modelValue"
          @input="$emit('update:modelValue', $event.target.value)"
          @keyup.enter="$emit('search')"
      />
      <button
          class="searchbar__button"
          type="button"
          :disabled="loading"
          aria-label="Search"
          @click="$emit('search')"
      >
        <img src="../assets/searchbar_icon.png" alt="Search" />
      </button>
    </div>

    <FilterMenu v-if="filter" :filter="filter" />
  </div>
</template>

<style scoped>
.searchbar-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 50%;
}

.searchbar {
  position: relative;
  flex: 1;
}

.searchbar__input {
  width: 100%;
  height: 3.5rem;
  font-size: 1.5rem;
  border-radius: 2rem;
  border: 3px solid black;
  box-sizing: border-box;
  padding: 0 4rem 0 1.5rem;
  font-family: "Century Gothic", Helvetica, sans-serif;
}

.searchbar__button {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  width: 3.5rem;
  height: 3.5rem;
  border: none;
  background: transparent;
  cursor: pointer;
}

.searchbar__button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.searchbar__button img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>