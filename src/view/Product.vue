<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-4">Products</h1>
        <v-text-field
          v-model="onSearch"
          label="Search products"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          clearable
          hide-details
          class="mb-6"
        ></v-text-field>
      </v-col>
    </v-row>

    <v-row>
      <v-col
        v-for="p in filteredProducts"
        :key="p.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card height="100%" class="d-flex flex-column hover-card">
          <div class="position-relative">
            <v-img
              :src="p.image"
              height="200"
              contain
              class="bg-white pa-4"
            ></v-img>
            <v-chip
              color="secondary"
              size="small"
              class="category-chip"
              label
            >
              {{ p.category }}
            </v-chip>
          </div>

          <v-card-title class="text-subtitle-1 font-weight-bold">
            {{ p.title }}
          </v-card-title>

          <v-card-text class="flex-grow-1">
            <div class="text-caption text-truncate-3">
              {{ p.description }}
            </div>
          </v-card-text>

          <v-card-actions class="d-flex justify-space-between align-center pa-4">
             <v-chip color="green" text-color="white" label>
                {{ p.price }} $
             </v-chip>
             <v-btn icon color="primary" variant="text">
               <v-icon>mdi-cart-plus</v-icon>
             </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { computed, onMounted, ref } from 'vue'

  const products = ref([])
  const onSearch = ref('')

  async function getProduct() {
    try {
      const response = await fetch("https://fakestoreapi.com/products")
      products.value = await response.json()
    } catch (error) {
      console.log(error);
    }
  }
  onMounted(getProduct)

  const filteredProducts = computed(()=>{
    if (!onSearch.value) {
      return products.value
    }
    return products.value.filter(v => {
      const search = onSearch.value.toLowerCase();
      return v.title.toLowerCase().includes(search) || 
        v.description.toLowerCase().includes(search)
    })
  })

</script>

<style scoped>
.category-chip {
  position: absolute;
  bottom: 8px;
  right: 8px;
}
.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.hover-card:hover {
  transform: translateY(-5px);
  transition: transform 0.3s ease;
  box-shadow: 0 4px 25px 0 rgba(0,0,0,0.1);
}
</style>
