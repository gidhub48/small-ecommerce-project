<script setup>
import { onMounted, ref } from "vue";
import Cart from "./components/Cart.vue";

const isLogin = ref(true)

onMounted(()=>{
  const token = localStorage.getItem('token')
  if (token) {
    isLogin.value = false
  }
})
</script>

<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>My Shop</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn text to="/">Home</v-btn>
      <v-btn text to="/product">Products</v-btn>
      <v-btn v-if="token" text to="/login">Login</v-btn>
      <v-btn text to="/register">Register</v-btn>
      <cart/>
    </v-app-bar>

    <v-main>
      <v-container>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
</style>
