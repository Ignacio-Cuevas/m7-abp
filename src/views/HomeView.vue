<template>
  <v-container>
    <HeaderComp>Página Home</HeaderComp>

    <v-alert
      v-if="messageAlert.text"
      :text="messageAlert.text"
      :title="messageAlert.title"
      :icon="messageAlert.icon"
      type="success"
      variant="tonal"
      closable
      class="mb-6"
    />

    <ProductList />
  </v-container>
</template>

<script setup>
import HeaderComp from '@/components/HeaderComp.vue';
import ProductList from '@/components/ProductList.vue'
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
document.title = "ShowCase - Home";

const messageAlert = ref({
    text: "",
    title: "",
    icon: "mdi-check"
});

onMounted(() => {
  if (route.query.text) {
    messageAlert.value.text = route.query.text;
    messageAlert.value.title = route.query.title || "Mensaje";
    if (route.query.icon) {
      messageAlert.value.icon = route.query.icon;
    }
  }
})
</script>

<style scoped></style>