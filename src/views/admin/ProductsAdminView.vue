<template>
  <v-container>
    <HeaderComp>Gestión de productos</HeaderComp>

    <v-card class="mb-8 pa-6" border variant="flat">
      <v-card-title class="text-h6 mb-4">
        {{ editMode ? 'Editar Producto' : 'Crear Nuevo Producto' }}
      </v-card-title>
      
      <v-form @submit.prevent="createOrUpdate">
        <v-row Reyes>
          <v-col cols="12">
            <v-text-field v-model="product.name" label="Nombre" variant="outlined" density="comfortable" required />
          </v-col>
          <v-col cols="12">
            <v-textarea v-model="product.description" label="Descripción" variant="outlined" density="comfortable" rows="3" required />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-text-field v-model.number="product.price" label="Precio" type="number" prefix="$" variant="outlined" density="comfortable" required min="1" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-text-field v-model.number="product.stock" label="Stock" type="number" variant="outlined" density="comfortable" required min="0" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-text-field v-model="product.image" label="URL Imagen" variant="outlined" density="comfortable" required />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-select v-model="product.category" :items="productsStore.categories" label="Categoría" variant="outlined" density="comfortable" required />
          </v-col>
        </v-row>
        
        <v-card-actions class="px-0 pt-4">
          <v-btn type="submit" :color="editMode ? 'warning' : 'primary'" variant="flat" size="large" class="text-capitalize">
            {{ editMode ? 'Guardar Cambios' : 'Crear Producto' }}
          </v-btn>
          <v-btn variant="text" @click="resetForm" class="text-capitalize ml-2">Reset</v-btn>
        </v-card-actions>
      </v-form>
    </v-card>

    <v-card border variant="flat">
      <v-card-title class="text-h6 pa-4">Listado de productos</v-card-title>
      <v-divider></v-divider>
      
      <v-table hover>
        <thead>
          <tr>
            <th class="text-left">ID</th>
            <th class="text-left">Nombre</th>
            <th class="text-left">Imagen</th>
            <th class="text-left">Precio</th>
            <th class="text-left">Stock</th>
            <th class="text-left">Categoría</th>
            <th class="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in productsStore.products" :key="p.id">
            <td class="text-caption text-grey">{{ p.id?.substring(0, 8) }}...</td>
            <td class="font-weight-medium">{{ p.name }}</td>
            <td class="py-2">
              <v-img :src="p.image" width="60" height="40" cover border class="rounded"></v-img>
            </td>
            <td>${{ p.price }}</td>
            <td>
              <v-chip :color="p.stock > 0 ? 'success' : 'error'" size="x-small" label>
                {{ p.stock }}
              </v-chip>
            </td>
            <td>{{ p.category }}</td>
            <td class="text-center">
              <v-btn icon="mdi-pencil" size="small" variant="text" color="warning" @click="preEdit(p.id)"></v-btn>
              <v-btn icon="mdi-delete" size="small" variant="text" color="error" @click="deleteProduct(p.id, p.name)"></v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      
      <v-row v-if="productsStore.products.length === 0" justify="center" class="pa-10">
        <v-col cols="auto" class="text-center">
          <v-icon size="48" color="grey-lighten-2">mdi-package-variant-remove</v-icon>
          <p class="text-grey mt-2">No hay productos para mostrar...</p>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup>
import HeaderComp from '@/components/HeaderComp.vue';
import { onMounted, ref } from 'vue';
import { useProductsStore } from '@/stores/products.store';

const productsStore = useProductsStore();

const product = ref({
    id: "",
    name: "",
    description: "",
    price: 1,
    stock: 0,
    image: "https://placehold.co/600x400",
    category: ""
});

const editMode = ref(false);

const resetForm = () => {
    product.value = {
        id: "",
        name: "",
        description: "",
        price: 1,
        stock: 0,
        image: "https://placehold.co/600x400",
        category: ""
    }
    editMode.value = false;
};

const preEdit = (id) => {
    editMode.value = true;
    let productFound = productsStore.getProduct(id);
    product.value = {...productFound };
};

const deleteProduct = async (id, name) => {
    if(!confirm("Está seguro que desea eliminar el producto: "+ name)) return;
    let respuesta = await productsStore.deleteProduct(id);
    if(respuesta.error) return alert(respuesta.error);
    alert(respuesta.success);
}

const createOrUpdate = async () => {
    let respuesta;
    if(editMode.value){
        respuesta = await productsStore.updateProduct(product.value);
    }else{
        respuesta = await productsStore.createProduct(product.value);
    }
    
    if(respuesta.error) return alert(respuesta.error);
    alert(respuesta.success);
    resetForm();
}

onMounted(async () => {
    let respuesta = await productsStore.fetchProducts();
    if (respuesta.error) alert(respuesta.error);
});
</script>

<style scoped></style>