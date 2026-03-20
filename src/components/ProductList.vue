<template>
    <v-container>
        <!-- Category Filters -->
        <v-row justify="center" class="py-5">
            <v-chip-group v-model="categoriesFilter" column multiple selected-class="bg-primary text-white">
                <v-chip v-for="category in productStore.categories" :key="category" :value="category" filter variant="outlined">
                    {{ category }}
                </v-chip>
            </v-chip-group>
        </v-row>

        <!-- Stats -->
        <v-row class="mb-4">
            <v-col cols="12" class="text-center text-grey-darken-1">
                <p>Existentes: {{ productStore.products.length }} | Filtrados: {{ productsFilterByCategory.length }}</p>
            </v-col>
        </v-row>

        <!-- Search and Price Filters -->
        <v-card variant="flat" border class="pa-4 mb-6">
            <v-row>
                <v-col cols="12" md="6">
                    <v-text-field v-model="searchNameOrDescription" label="Buscar por nombre o descripción"
                        prepend-inner-icon="mdi-magnify" variant="outlined" density="comfortable" hide-details />
                </v-col>
                <v-col cols="6" md="3">
                    <v-text-field v-model.number="min" label="Precio Mínimo" prefix="$" type="number" variant="outlined"
                        density="comfortable" hide-details />
                </v-col>
                <v-col cols="6" md="3">
                    <v-text-field v-model.number="max" label="Precio Máximo" prefix="$" type="number" variant="outlined"
                        density="comfortable" hide-details />
                </v-col>
            </v-row>
        </v-card>

        <!-- Product Grid -->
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
import ProductCard from '@/components/ProductCard.vue';
import { useProductsStore } from '@/stores/products.store';
import { ref, onMounted, computed } from 'vue';

const productStore = useProductsStore();

const categoriesFilter = ref([]);
const searchNameOrDescription = ref("");

const min = ref(1);
const max = ref(9999999);

const productsFilterByCategory = computed(() => {
    let productosFilter = productStore.products;
    
    // Filter by categories if any selected
    if (categoriesFilter.value.length > 0) {
        productosFilter = productosFilter.filter(p => categoriesFilter.value.includes(p.category));
    }

    if (searchNameOrDescription.value) {
        let query = searchNameOrDescription.value.toLowerCase();
        productosFilter = productosFilter.filter(p => 
            p.description.toLowerCase().includes(query) || 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );
    }

    productosFilter = productosFilter.filter(p => p.price >= min.value && p.price <= max.value);

    return productosFilter;
});

onMounted(async () => {
    await productStore.fetchProducts();
    // Start with all categories selected by default or none
    // Let's keep it empty for "show all" logic as implemented in the computed
    categoriesFilter.value = [];
});
</script>

<style scoped></style>