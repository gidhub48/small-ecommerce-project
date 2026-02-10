<script setup>
import { onMounted, reactive, ref } from 'vue';

const form = reactive({
    username: '',
    title: '',
    content: ''
})
const counter = ref(0)
const post = ref([
    {id: 1, username: "krux", title: "hello world", content: "idk"},
    {id: 2, username: "krux", title: "hello world", content: "idk"},
    {id: 3, username: "krux", title: "hello world", content: "idk"},
    {id: 4, username: "krux", title: "hello world", content: "idk"},
    {id: 5, username: "krux", title: "hello world", content: "idk"}
])

function dec() {
    if (counter.value > 0) {
        counter.value--
    }
}
function inc() {
    counter.value++
}

function submitPost(e) {
    // e.preventDefault() handled by @submit.prevent
    console.log(form.username, form.title);
    post.value.push({
        id: post.value.length + 1, 
        username: form.username, 
        title: form.title, 
        content: form.content
    })
    // Reset form
    form.username = ''
    form.title = ''
    form.content = ''
}

const products = ref([])
const errProds = ref(null)

onMounted(async ()=>{
    try {
        const response = await fetch('http://localhost:5000/posts')
        // Check if response is ok, sometimes localhost:5000 might not be running
        if(response.ok) {
            const data = await response.json()
            products.value = data
            console.log(products);
        } else {
             console.warn("Fetch posts failed, maybe server not running?")
        }
    } catch (error) {
        console.log(error);
        errProds.value = error
    }
})
</script>

<template>
    <v-container>
        <v-row>
            <v-col cols="12" class="text-center">
                 <h1 class="text-h4 mb-4">Todo / Posts Manager</h1>
            </v-col>
        </v-row>

        <v-row justify="center" class="mb-6">
            <v-col cols="12" sm="6" class="text-center">
                <v-card class="pa-4">
                    <v-card-title>Counter: {{ counter }}</v-card-title>
                    <v-card-actions class="justify-center">
                        <v-btn color="error" @click="dec">Decrease</v-btn>
                        <v-btn color="success" @click="inc">Increase</v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>

        <v-row>
            <v-col cols="12" md="6">
                <v-card>
                    <v-card-title>Add New Post</v-card-title>
                    <v-card-text>
                        <v-form @submit.prevent="submitPost">
                            <v-text-field v-model="form.title" label="Title" variant="outlined" required></v-text-field>
                            <v-text-field v-model="form.content" label="Content" variant="outlined" required></v-text-field>
                            <v-text-field v-model="form.username" label="Username" variant="outlined" required></v-text-field>
                            <v-btn type="submit" color="primary" block>Submit</v-btn>
                        </v-form>
                    </v-card-text>
                </v-card>
            </v-col>

            <v-col cols="12" md="6">
                <v-card>
                    <v-card-title>Recent Posts</v-card-title>
                    <v-list lines="two">
                         <v-list-item v-for="(p, index) in post" :key="index" :title="p.title" :subtitle="p.content">
                             <template v-slot:append>
                                 <v-chip size="small">{{ p.username }}</v-chip>
                             </template>
                         </v-list-item>
                    </v-list>
                </v-card>
            </v-col>
        </v-row>
        
        <v-row v-if="products.length > 0">
             <v-col cols="12">
                 <h3>Fetched Products/Posts</h3>
                 <v-list>
                     <v-list-item v-for="v in products" :key="v.id" :title="v.title" :subtitle="v.description"></v-list-item>
                 </v-list>
             </v-col>
        </v-row>
        <v-alert v-if="errProds" type="warning" title="Error fetching products" :text="errProds.message"></v-alert>

    </v-container>
</template>

<style scoped>
</style>