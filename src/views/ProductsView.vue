<template>
  <v-container>
    <HeaderComp>Listado de productos</HeaderComp>

    <v-row justify="center" class="py-5">
      <v-chip-group v-model="categoriesFilter" column multiple selected-class="bg-primary text-white">
        <v-chip v-for="category in productStore.categories" :key="category" :value="category" filter variant="outlined">
          {{ category }}
        </v-chip>
      </v-chip-group>
    </v-row>

    <v-row class="mb-4">
      <v-col cols="12" class="text-center text-grey-darken-1">
        <p>Existentes: {{ productStore.products.length }} | Filtrados: {{ productsFilterByCategory.length }}</p>
      </v-col>
    </v-row>

    <v-row v-if="productsFilterByCategory.length > 0">
      <v-col v-for="product in productsFilterByCategory" :key="product.id" cols="12" sm="6" md="4" lg="3">
        <ProductCard :product="product" />
      </v-col>
    </v-row>
    <v-row v-else justify="center" class="py-10">
      <v-col cols="auto">
        <v-icon size="64" color="grey-lighten-1">mdi-package-variant</v-icon>
        <p class="text-h6 text-grey-lighten-1 mt-4">No hay productos para mostrar...</p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import HeaderComp from '@/components/HeaderComp.vue';
import ProductCard from '@/components/ProductCard.vue';
import { useProductsStore } from '@/stores/products.store';
import { ref, onMounted, computed } from 'vue';

document.title = "ShowCase - Products";

const productStore = useProductsStore();
const categoriesFilter = ref([]);

const productsFilterByCategory = computed(() => {
    if (categoriesFilter.value.length === 0) return productStore.products;
    return productStore.products.filter(p => categoriesFilter.value.includes(p.category));
});

onMounted(async () => {
    await productStore.fetchProducts();
    // Default to show all
    categoriesFilter.value = [];
});
</script>

<style scoped></style>