<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="primary" dark flat>
            <v-toolbar-title>Login</v-toolbar-title>
          </v-toolbar>
          <v-card-text>
            <v-form @submit.prevent="login">
              <v-text-field
                v-model="username"
                label="Username"
                type="text"
                variant="outlined"
                required
              ></v-text-field>
              <v-text-field
                id="password"
                v-model="password"
                label="Password"
                type="password"
                variant="outlined"
                required
              ></v-text-field>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" @click="login">Login</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const username = ref('')
const password = ref('')
let token = ""

function login(e) {
  e.preventDefault() // preventDefault is handled by @submit.prevent
  fetch("https://fakestoreapi.com/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: username.value, 
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    token=data
    if (token) {
      localStorage.setItem("token", token.token);
      console.log(token);
    }
  })
  .catch(err => console.error(err));

  router.push('/')
}
  
// login get token, convert in jwt.io see the data
</script>
