import { reactive } from "vue";

/* ---------- Konstanten ---------- */

// Kategoriegruppen -> Open-Food-Facts-Kategorie-Tags
// "food" = alles, was kein Getränk ist (wird clientseitig ausgeschlossen)
export const CATEGORY_GROUPS = [
    { key: "all",       label: "All" },
    { key: "food",      label: "Food",            exclude: ["en:beverages"] },
    { key: "drinks",    label: "Drinks",          tags: ["en:beverages"] },
    { key: "dairy",     label: "Dairy",           tags: ["en:dairies"] },
    { key: "meat-fish", label: "Meat & Fish",     tags: ["en:meats-and-their-products", "en:meats", "en:fishes-and-their-products"] },
    { key: "fruit-veg", label: "Fruit & Veg",     tags: ["en:fruits-and-vegetables-based-foods", "en:fruits", "en:vegetables"] },
    { key: "snacks",    label: "Snacks & Sweets", tags: ["en:snacks", "en:sweet-snacks", "en:chocolates", "en:confectioneries"] },
];

export const NUTRI_GRADES = ["a", "b", "c", "d", "e"];

// Feste Auswahl bekannter Marken (Wert = brands_tags der API)
export const BRANDS = [
    { tag: "nestle",       label: "Nestlé" },
    { tag: "coca-cola",    label: "Coca-Cola" },
    { tag: "migros",       label: "Migros" },
    { tag: "coop",         label: "Coop" },
    { tag: "emmi",         label: "Emmi" },
    { tag: "ritter-sport", label: "Ritter Sport" },
    { tag: "lindt",        label: "Lindt" },
    { tag: "danone",       label: "Danone" },
    { tag: "evian",        label: "Evian" },
    { tag: "barilla",      label: "Barilla" },
];

export const DIETS = [
    { key: "all",         label: "All" },
    { key: "vegan",       label: "Vegan" },
    { key: "vegetarian",  label: "Vegetarian" },
    { key: "pescetarian", label: "Pescetarian" },
];

// Felder, die wir von der API brauchen (hält die Antwort klein)
export const PRODUCT_FIELDS =
    "code,product_name,image_front_url,brands_tags,categories_tags," +
    "nutriscore_grade,nutrition_grades,ingredients_analysis_tags";

/* ---------- Produkt aus der API in unser Format bringen ---------- */
export function normalizeProduct(p, id = p.code) {
    // "unknown" / "not-applicable" -> leer
    const rawGrade = (p.nutriscore_grade || p.nutrition_grades || "").toLowerCase();

    return {
        id: String(id),
        title: p.product_name || "Unbekanntes Produkt",
        image: p.image_front_url || "",
        grade: NUTRI_GRADES.includes(rawGrade) ? rawGrade : "",
        brandTags: p.brands_tags || [],
        categories: p.categories_tags || [],
        analysis: p.ingredients_analysis_tags || [],
    };
}

/* ---------- Hilfsfunktionen ---------- */
export function toggleInList(list, value) {
    const i = list.indexOf(value);
    if (i === -1) list.push(value);
    else list.splice(i, 1);
}

export function countActive(filter) {
    let n = 0;
    if (filter.category !== "all") n++;
    if (filter.grades.length) n++;
    if (filter.brands.length) n++;
    if (filter.diet !== "all") n++;
    return n;
}

export function resetFilter(filter) {
    filter.category = "all";
    filter.grades = [];
    filter.brands = [];
    filter.diet = "all";
}

/* ---------- Filter-Zustand + Matching (clientseitig, keine API-Anfragen) ---------- */
export function useProductFilter() {
    const filter = reactive({
        category: "all",
        grades: [],   // leer = kein Filter
        brands: [],   // leer = kein Filter
        diet: "all",
    });

    function matchesCategory(product) {
        const group = CATEGORY_GROUPS.find(g => g.key === filter.category);
        if (!group || group.key === "all") return true;

        const cats = product.categories;
        if (group.exclude && group.exclude.some(t => cats.includes(t))) return false;
        if (group.tags) return group.tags.some(t => cats.includes(t));
        return true; // "food": nichts ausgeschlossen
    }

    function matchesGrade(product) {
        if (!filter.grades.length) return true;
        return filter.grades.includes(product.grade);
    }

    function matchesBrand(product) {
        if (!filter.brands.length) return true;
        // "coop" soll auch "coop-naturaplan" treffen
        return product.brandTags.some(bt =>
            filter.brands.some(b => bt === b || bt.startsWith(b + "-"))
        );
    }

    function matchesDiet(product) {
        if (filter.diet === "all") return true;

        const a = product.analysis;
        const isVegan = a.includes("en:vegan");
        const isVegetarian = isVegan || a.includes("en:vegetarian");

        if (filter.diet === "vegan") return isVegan;
        if (filter.diet === "vegetarian") return isVegetarian;

        // Pescetarisch: vegetarisch ODER Fisch ohne anderes Fleisch (Annäherung)
        const hasFish = product.categories.includes("en:fishes-and-their-products");
        const hasMeat = product.categories.includes("en:meats-and-their-products")
            || product.categories.includes("en:meats");
        return isVegetarian || (hasFish && !hasMeat);
    }

    function matches(product) {
        return matchesCategory(product)
            && matchesGrade(product)
            && matchesBrand(product)
            && matchesDiet(product);
    }

    return { filter, matches };
}