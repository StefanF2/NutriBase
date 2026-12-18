<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import {
  CATEGORY_GROUPS,
  NUTRI_GRADES,
  BRANDS,
  DIETS,
  countActive,
  resetFilter,
  toggleInList
} from "../composables/productFilter.js";

// "filter" ist das reaktive Objekt aus useProductFilter()
const props = defineProps({
  filter: { type: Object, required: true }
});

const isOpen = ref(false);
const openKey = ref(null);
const root = ref(null);

const options = [
  { key: "category", label: "Category" },
  { key: "nutriscore", label: "Nutri-Score" },
  { key: "brand", label: "Brand" },
  { key: "diet", label: "Diet" },
];

const activeCount = computed(() => countActive(props.filter));

function toggleMenu() {
  isOpen.value = !isOpen.value;
  openKey.value = null;
}

function toggleSub(key) {
  openKey.value = openKey.value === key ? null : key;
}

// Klick irgendwo ausserhalb des Filters -> Menü schliessen
function closeOnOutsideClick(event) {
  if (!isOpen.value || !root.value) return;
  if (event.composedPath().includes(root.value)) return;
  isOpen.value = false;
  openKey.value = null;
}

onMounted(() => document.addEventListener("click", closeOnOutsideClick));
onBeforeUnmount(() => document.removeEventListener("click", closeOnOutsideClick));
</script>

<template>
  <div class="filter-wrapper" ref="root">
    <button
        class="filter"
        :class="{ active: isOpen }"
        type="button"
        @click="toggleMenu"
    >
      <svg class="filter-icon" viewBox="0 0 24 24" width="18" height="18" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" />
      </svg>
      <span>Filter</span>
      <span v-if="activeCount" class="badge">{{ activeCount }}</span>
    </button>

    <div v-if="isOpen" class="filter-dropdown">
      <div v-for="opt in options" :key="opt.key" class="filter-item">
        <button
            class="filter-option"
            :class="{ active: openKey === opt.key }"
            type="button"
            @click="toggleSub(opt.key)"
        >
          <svg class="option-arrow" viewBox="0 0 24 24" width="14" height="14" fill="none"
               stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          <span>{{ opt.label }}</span>
        </button>

        <div v-if="openKey === opt.key" class="sub-dropdown">

          <!-- Kategorie (Einfachauswahl) -->
          <div v-if="opt.key === 'category'" class="chip-list">
            <button
                v-for="g in CATEGORY_GROUPS"
                :key="g.key"
                type="button"
                class="chip"
                :class="{ selected: filter.category === g.key }"
                @click="filter.category = g.key"
            >{{ g.label }}</button>
          </div>

          <!-- Nutri-Score (Mehrfachauswahl) -->
          <div v-else-if="opt.key === 'nutriscore'" class="grade-list">
            <button
                v-for="grade in NUTRI_GRADES"
                :key="grade"
                type="button"
                class="grade"
                :class="['grade-' + grade, { selected: filter.grades.includes(grade) }]"
                @click="toggleInList(filter.grades, grade)"
            >{{ grade.toUpperCase() }}</button>
          </div>

          <!-- Marke (Mehrfachauswahl) -->
          <div v-else-if="opt.key === 'brand'" class="check-list">
            <label v-for="b in BRANDS" :key="b.tag" class="check-row">
              <input
                  type="checkbox"
                  :checked="filter.brands.includes(b.tag)"
                  @change="toggleInList(filter.brands, b.tag)"
              />
              <span>{{ b.label }}</span>
            </label>
          </div>

          <!-- Ernährungsform (Einfachauswahl) -->
          <div v-else-if="opt.key === 'diet'" class="chip-list">
            <button
                v-for="d in DIETS"
                :key="d.key"
                type="button"
                class="chip"
                :class="{ selected: filter.diet === d.key }"
                @click="filter.diet = d.key"
            >{{ d.label }}</button>
          </div>

        </div>
      </div>

      <button
          class="reset-button"
          type="button"
          :disabled="!activeCount"
          @click="resetFilter(filter)"
      >Reset filters</button>
    </div>
  </div>
</template>

<style scoped>
.filter-wrapper {
  position: relative;
  z-index: 101;
}

.filter {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 42px;
  padding: 0 14px;
  border: 2px solid black;
  border-radius: 6px;
  background-color: white;
  color: black;
  font-family: "Century Gothic", sans-serif;
  font-size: 16px;
  cursor: pointer;
}

.filter.active {
  background-color: #eee;
}

.badge {
  font-size: 14px;
}

.badge::before { content: "("; }
.badge::after { content: ")"; }

.filter-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 200px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 50;
  background-color: white;
  border: 2px solid black;
  border-radius: 6px;
}

.filter-item {
  position: relative;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 8px 10px;
  border: none;
  background: transparent;
  color: black;
  font-family: "Century Gothic", sans-serif;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
}

.filter-option:hover,
.filter-option.active {
  background-color: #eee;
}

.option-arrow {
  opacity: 0.6;
}

.sub-dropdown {
  position: absolute;
  top: 0;
  right: calc(100% + 10px);
  width: 220px;
  min-height: 100px;
  max-height: 320px;
  overflow-y: auto;
  padding: 10px;
  background-color: white;
  border: 2px solid black;
  border-radius: 6px;
  z-index: 99;
  font-family: "Century Gothic", sans-serif;
}

/* Chips (Kategorie, Ernährungsform) */
.chip-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.chip {
  padding: 6px 10px;
  border: 1px solid black;
  border-radius: 0;
  background-color: white;
  color: black;
  font-family: "Century Gothic", sans-serif;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

.chip:hover {
  background-color: #eee;
}

.chip.selected {
  background-color: black;
  color: white;
}

/* Nutri-Score Buttons */
.grade-list {
  display: flex;
  gap: 4px;
}

.grade {
  width: 34px;
  height: 34px;
  border: 3px solid transparent;
  color: white;
  font-family: "Century Gothic", sans-serif;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
}

.grade.selected {
  border-color: black;
}

.grade-a { background-color: #038141; }
.grade-b { background-color: #85bb2f; }
.grade-c { background-color: #fecb02; color: black; }
.grade-d { background-color: #ee8100; }
.grade-e { background-color: #e63e11; }

/* Marken-Checkboxen */
.check-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.check-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  cursor: pointer;
}

.check-row input {
  accent-color: black;
  cursor: pointer;
}

/* Reset */
.reset-button {
  margin-top: 4px;
  padding: 6px 10px;
  border: 1px solid black;
  background-color: white;
  color: black;
  font-family: "Century Gothic", sans-serif;
  font-size: 14px;
  cursor: pointer;
}

.reset-button:hover:not(:disabled) {
  background-color: #eee;
}

.reset-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>