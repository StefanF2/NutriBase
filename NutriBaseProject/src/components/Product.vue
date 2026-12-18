<script setup>
import { ref, computed, watch } from "vue";
import { useFavorites } from "../data/Favorites.js";
import Result from "./Result.vue";
import SearchBar from "./SearchBar.vue";
import {
  useProductFilter,
  countActive,
  normalizeProduct,
  PRODUCT_FIELDS
} from "../composables/productFilter.js";

const {liked} = useFavorites();

const message = ref("");
const searchTerm = ref("");
const searchedbar = ref(false);

const { filter, matches } = useProductFilter();

// Sobald ein Filter aktiv ist, die Ergebnisse direkt anzeigen
watch(
    () => countActive(filter),
    (n) => {
      if (n > 0) searchedbar.value = true;
    }
);

const favoriteItems = ref([]);

const filteredProducts = computed(() => {
  const search = searchTerm.value.trim().toLowerCase();

  return favoriteItems.value.filter((product) =>
      product.title.toLowerCase().includes(search) && matches(product)
  );
});

async function loadFavorites() {
  const ids = [...liked.value];

  const products = await Promise.all(
      ids.map(async (id) => {
        try {
          const response = await fetch(
              `https://world.openfoodfacts.org/api/v2/product/${id}.json?fields=${PRODUCT_FIELDS}`
          );

          const data = await response.json();

          if (data.status !== 1) return null;

          return normalizeProduct(data.product, id);
        } catch (error) {
          console.error("Produkt konnte nicht geladen werden:", id, error);
          return null;
        }
      })
  );

  favoriteItems.value = products.filter(Boolean);
}

watch(
    liked,
    () => {
      loadFavorites();
    },
    { immediate: true, deep: true }
);

function showResults() {
  searchedbar.value = true;
}

function search() {
  searchTerm.value = message.value;
  showResults();
}
</script>

<template>
  <div class="background"><img class="logo" src="../assets/Logo.jpg" alt="" /></div>

  <div class="text">
    <h1 class="title">Favorites</h1>
    <h2 class="undertitle">Your favorite products for quick access</h2>

    <div class="search-wrap">
      <SearchBar
          v-model="message"
          placeholder="Favorites..."
          :filter="filter"
          @search="search"
      />
    </div>
  </div>
  <section class="products-closed" v-show="!searchedbar">
  </section>
  <section class="products" v-show="searchedbar">
    <h2 id="result__header">Best results:</h2>
    <div class="result__grid">
      <Result
          v-for="item in filteredProducts"
          :key="item.id"
          :title="item.title"
          :image="item.image"
          :id="item.id"
      />
    </div>
    <div v-if="filteredProducts.length === 0" class="no-results">
      No favorites found
    </div>
  </section>
</template>

<style scoped>
.text {
  z-index: 10;
  font-family: "Century Gothic", sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-top: 45px;
}

.title {
  padding-top: 40px;
  font-size: 6rem;
}

.undertitle {
  padding-top: 40px;
  font-size: 1.5rem;
}

.background {
  position: fixed;
  inset: 0;
  z-index: -100;
  overflow: hidden;
}

.logo {
  width: 100%;
  max-width: 100%;
  opacity: 0.3;
}

.search-wrap {
  width: 100%;
  margin-top: 50px;
  margin-bottom: 100px;
  display: flex;
  justify-content: center;
}

/* ---------- Ergebnisse ---------- */
.products {
  margin: 40px 15rem 0;
  text-align: center;
}
.products-closed{
  margin: 40px 15rem 0;
  text-align: center;
  min-height: 400px;
}
.no-results {
  font-family: "Century Gothic", sans-serif;
  font-size: 24px;
  margin: 40px 10px;
}

.result__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  z-index: 0;
}

#result__header {
  font-size: 2rem;
  font-family: "Century Gothic", Helvetica, sans-serif;
  padding-bottom: 1rem;
}
</style>

<style>
* {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  max-width: 100%;
  overflow-x: hidden;
}

html,
body,
* {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

html::-webkit-scrollbar,
body::-webkit-scrollbar,
*::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
</style>