<template>
  <v-card class="mx-auto" height="100%" elevation="0" border variant="outlined">
    <v-img :src="product.image" cover height="200" class="align-end text-white bg-grey-lighten-2">
      <v-card-title class="bg-black-alpha-50 py-2">{{ product.name }}</v-card-title>
    </v-img>

    <v-card-text class="pt-4">
      <p class="text-body-2 text-truncate-2 mb-2">{{ product.description }}</p>
      
      <div class="d-flex align-center justify-space-between mt-4">
        <span class="text-h6 font-weight-bold color-primary">${{ product.price }}</span>
        <v-chip size="small" variant="tonal">{{ product.category }}</v-chip>
      </div>
    </v-card-text>

    <v-divider></v-divider>

    <v-card-actions>
      <v-btn color="primary" variant="text" block>Ver Detalle</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps(['product']);
</script>

<style scoped>
.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  height: 2.5em;
}
.bg-black-alpha-50 {
  background-color: rgba(0, 0, 0, 0.4);
}
</style>