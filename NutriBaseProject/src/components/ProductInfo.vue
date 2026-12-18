<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useFavorites } from "../data/Favorites.js";

const route = useRoute();

const product = ref(null);
const loading = ref(true);
const error = ref(false);

const { isLiked, toggleFavorite } = useFavorites();
const formatNutrimentName = (name) => {
  return name
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, char => char.toUpperCase());
};

const filteredNutriments = (nutriments) => {
  return Object.entries(nutriments).filter(([key]) => {
    return !key.endsWith("_unit") &&
        !key.endsWith("_value") &&
        !key.endsWith("_label") &&
        !key.endsWith("_serving");
  });
};
onMounted(async () => {
  try {
    const response = await fetch(
        `https://world.openfoodfacts.org/api/v2/product/${route.params.id}.json`
    );

    const data = await response.json();

    if (data.status === 1) {
      const p = data.product;

      product.value = {
        id: String(route.params.id),
        title: p.product_name || "Unbekanntes Produkt",
        image: p.image_front_url || "",
        brands: p.brands || "",
        quantity: p.quantity || "",
        nutrition_grades: p.nutrition_grades || "",
        nutriments: p.nutriments || "",
        category: p.categories || ""
      };
    } else {
      error.value = true;
    }
  } catch {
    error.value = true;
  } finally {
    loading.value = false;
  }
});
</script>
<template>
  <main>
    <div v-if="loading" class="info__container">
      Produkt wird geladen...
    </div>
    <div v-else-if="product" class="info__container">

      <h1 id="info__title">{{ product.title }}</h1>

      <div class="info__details">
        <h2 v-if="product.brands">{{ product.brands }}</h2>
        <p><b>ID: </b>{{ product.id }}</p>
        <p v-if="product.quantity"><b>Quantity: </b>{{ product.quantity }}</p>
        <p v-if="product.nutrition_grades"><b>Nutri-Score: </b>{{ product.nutrition_grades.toUpperCase() }}</p>
        <p v-if="product.category"><b>Category: </b>{{product.category}}</p>
      </div>
      <div class="info__image__save">
        <img v-if="product.image" :src="product.image" :alt="product.title" class="info__image"/>
      <button type="button" @click="toggleFavorite(product.id)" class="info__save">
        {{ isLiked(product.id) ? "♥ Saved" : "♡ Add to Favorites" }}
      </button>
      </div>
        <div class="info__chart__container">
        <table v-if="product.nutriments" class="info__chart">
          <thead>
          <tr>
            <th>Nutriment</th>
            <th>Value</th>
            <th>Unit</th>
          </tr>
          </thead>

          <tbody>
          <tr
              v-for="[key, value] in filteredNutriments(product.nutriments)"
              :key="key"
          >
            <td>{{ formatNutrimentName(key) }}</td>
            <td>{{ value }}</td>
            <td>{{ product.nutriments[key.replace(/(_100g|_serving)$/, '') + '_unit'] || '-' }}</td>
          </tr>
          </tbody>

        </table>
      </div>

    </div>

    <div v-else class="info__container">
      Produkt konnte nicht gefunden werden.
    </div>
  </main>
</template>

<style scoped>
.info__container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "header header"
    "details image"
    "chart chart";
  gap: 2rem;
  margin: 5rem auto;
  padding: 2rem;
  max-width: 1000px;
  border: 2px solid black;
  border-radius: 8px;
}

#info__title {
  grid-area: header;
  font-size: 3rem;
  font-family: "Century Gothic", Helvetica, sans-serif;
}
.info__details {
  grid-area: details;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.info__details h2,
.info__details p {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  padding-bottom: 0.5rem;
}

.info__image__save{
  display: flex;
  flex-direction: column;
  justify-self: flex-end;
  align-self: start;
}
.info__image {
  grid-area: image;
  width: 100%;
  max-width: 250px;
  height: auto;
  border: 1px solid black;
}
.info__save {
  margin-top: 5px;
  justify-self: center;
  align-self: center;
  grid-area: image;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  border: 2px solid black;
  font-size: 1.2rem;
  width: 100%;
  height: 50px;
  justify-content: center;
  align-items: center;
}

.info__chart__container {
  grid-area: chart;
  height: 400px;
  overflow-y: auto;
  overflow-x: auto;
  border: 1px solid black;
  font-family: Arial, Helvetica, sans-serif;
}
.info__chart {
  width: 100%;
  border-collapse: collapse;
}
.info__chart th,
.info__chart td {
  border: 1px solid black;
  padding: 0.75rem;
  text-align: left;
}
.info__chart thead th {
  position: sticky;
  top: 0;
  background-color: #eee;
  z-index: 2;
  border-bottom: 2px solid black;
}
</style>