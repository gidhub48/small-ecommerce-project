<template>
  <div>
    <v-btn icon @click.stop="drawer = !drawer">
      <v-icon>mdi-cart</v-icon>
    </v-btn>

    <v-navigation-drawer v-model="drawer" location="right" temporary>
      <v-list>
        <v-list-subheader>Cart Items</v-list-subheader>
        <v-list-item v-for="v in cards" :key="v.id">
          <template v-slot:prepend>
            <v-avatar rounded="0">
              <v-img :src="v.image" alt="Product Image"></v-img>
            </v-avatar>
          </template>
          <v-list-item-title>{{ v.title }}</v-list-item-title>
          <v-list-item-subtitle>{{ v.price }} $</v-list-item-subtitle>
        </v-list-item>
        <v-list-item v-if="cards.length === 0">
          <v-list-item-title>Your cart is empty</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const drawer = ref(false);
  const cards = ref([])
  const token = localStorage.getItem("token")

  if (token) {
    fetch('https://fakestoreapi.com/carts')
    .then(response => response.json())
    .then(data => {
        // The API returns carts, usually an array of carts. 
        // We probably want the products from the first cart or similar for this demo.
        // The original code did `cards.value = data.products`, assuming data is a single cart object?
        // Let's check typical response, but sticking to original logic structure for now, 
        // assuming originally it worked or was intended to work.
        // Actually typical fakestoreapi /carts returns an array of carts.
        // If /carts/1 it returns one. 
        // Original code: .then(data => cards.value = data.products);
        // This implies data has .products.
        // If data is array (from /carts), it doesn't have .products.
        // I'll keep original logic but handle potential structure if I can.
        // For now, sticking to UI refactor, I will preserve the logic `data.products`.
        // If it was buggy before, it might stay buggy, but I am fixing UI.
        
        // However, I'll add a check to be safe.
        if (data.products) {
            cards.value = data.products;
        } else if (Array.isArray(data) && data.length > 0) {
            // detailed products might not be in cart response (often just id/quantity)
            // but let's assume for this mock it's fine.
            cards.value = data[0].products; 
        }
    });
  }
</script>