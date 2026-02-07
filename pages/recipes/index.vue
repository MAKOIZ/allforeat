<template>
  <v-container fluid class="page-wrapper">

    <!-- แถบหัว -->
    <div class="top-bar"></div>
    
    <v-container class="text-center py-7">
      <h1 class="recipe-title">สูตรอาหาร</h1>
      <p class="recipe-sub">ลงสูตรอาหาร / แนะนำสูตรอาหาร</p>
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

    <!-- ปุ่มเพิ่มสูตร -->
    <v-btn
      icon
      color="orange-darken-2"
      class="btn-add"
      @click="goAddRecipe"
    >
      <v-icon>mdi-plus</v-icon>
    </v-btn>

    <!-- BLOG SECTION -->
    <v-container class="mt-6">
      <v-row>
        <v-col
          v-for="recipe in recipes"
          :key="recipe.menuID"
          cols="12"
          md="6"
          lg="4"
        >
          <v-card
            class="blog-card"
            elevation="10"
            @click="goDetail(recipe.menuID)"
          >
            <v-card-title class="blog-title">
              {{ recipe.menuN }}
            </v-card-title>

            <v-card-text class="blog-preview">
              {{ recipe.menuR?.substring(0, 80) }}...
            </v-card-text>

            <v-card-actions class="d-flex justify-space-between">
              <v-btn
                size="small"
                color="primary"
                @click.stop="goDetail(recipe.menuID)"
              >
                อ่านต่อ
              </v-btn>

              <v-btn
                size="small"
                color="error"
                @click.stop="deleteRecipe(recipe.menuID)"
              >
                ลบ
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <div class="bottom-bar"></div>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

definePageMeta({
  layout: 'admin_layout'
})

const router = useRouter()
const recipes = ref([])


// ================= FETCH ALL =================
const fetchRecipes = async () => {
  const res = await $fetch('/api/recipe', {
    method: 'POST',
    body: { fn: 'select' }
  })

  if (res.status) {
    recipes.value = res.data
  }
}


// ================= DELETE =================
const deleteRecipe = async (id) => {

  const confirmDelete = await Swal.fire({
    title: 'ยืนยันการลบ?',
    text: "คุณต้องการลบสูตรนี้หรือไม่",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'ลบ',
    cancelButtonText: 'ยกเลิก'
  })

  if (!confirmDelete.isConfirmed) return

  const res = await $fetch('/api/recipe', {
    method: 'POST',
    body: {
      fn: 'delete',
      id: id
    }
  })

  if (res.status) {
    Swal.fire('สำเร็จ', 'ลบเรียบร้อย', 'success')
    fetchRecipes()
  }
}


// ================= ROUTER =================
const goDetail = (id) => {
  router.push(`/recipes/${id}`)
}

const goAddRecipe = () => {
  router.push('/Addrecipe/add')
}

const goBack = () => {
  router.back()
}


// ================= LOAD =================
onMounted(() => {
  fetchRecipes()
})
</script>

<style scoped>
.recipe-title {
  font-size: 42px;
  font-weight: 800;
  color: #da802b;
}

.recipe-sub {
  font-size: 18px;
  color: #e8ca05;
}

.blog-card {
  border-radius: 20px;
  transition: 0.3s;
  cursor: pointer;
}

.blog-card:hover {
  transform: translateY(-8px);
}

.blog-title {
  font-weight: bold;
  font-size: 20px;
  color: #da802b;
}

.blog-preview {
  color: #666;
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
</style>
