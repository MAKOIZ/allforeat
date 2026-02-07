<template>
  <v-container fluid class="page-wrapper">

    <!-- แถบหัว -->
    <div class="top-bar"></div>

    <v-container class="text-center py-7">
      <h1 class="recipe-title">รายละเอียดสูตรอาหาร</h1>
    </v-container>

    <!-- ปุ่มกลับ -->
    <v-btn
      icon
      color="orange"
      class="btn-back"
      @click="goBack"
    >
      <v-icon>mdi-arrow-left</v-icon>
    </v-btn>

    <!-- CONTENT -->
    <v-container class="d-flex justify-center">
      <v-card
        v-if="recipe"
        class="detail-card pa-6"
        max-width="800"
        elevation="10"
      >
        <v-card-title class="detail-title">
          {{ recipe.menuN }}
        </v-card-title>

        <v-card-subtitle class="mb-4">
          หมวดหมู่: {{ recipe.menuC }} |
          วันที่เพิ่ม: {{ recipe.dayadd }}
        </v-card-subtitle>

        <v-divider class="mb-4"></v-divider>

        <v-card-text class="detail-text">
          {{ recipe.menuR }}
        </v-card-text>

        <v-card-actions class="mt-4">
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-container>

    <div class="bottom-bar"></div>

  </v-container>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'
import { navigateTo } from '#app'

definePageMeta({
  layout: 'admin_layout'
})

const route = useRoute()
const router = useRouter()
const recipe = ref(null)

const fetchOne = async () => {

  const res = await $fetch('/api/recipe', {
    method: 'POST',
    body: {
      fn: 'selectOne',   // ✅ แก้ให้ตรงกับ API
      id: route.params.id
    }
  })

  if (res.status && res.data) {
    recipe.value = res.data
  } else {
    navigateTo('/recipes')
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  fetchOne()
})
</script>

<style scoped>
.recipe-title {
  font-size: 36px;
  font-weight: 800;
  color: #da802b;
}

.detail-card {
  border-radius: 20px;
}

.detail-title {
  font-size: 26px;
  font-weight: bold;
  color: #da802b;
}

.detail-text {
  font-size: 16px;
  line-height: 1.8;
}

.top-bar {
  height: 40px;
  background-color: #ffd54f;
}

.bottom-bar {
  height: 30px;
  background-color: #ffd54f;
  margin-top: 50px;
}

.btn-back {
  position: absolute;
  top: 90px;
  left: 20px;
}
</style>
