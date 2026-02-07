<template>
  <v-container fluid class="page-wrapper">

    <!-- แถบหัว -->
    <div class="top-bar"></div>

    <v-container class="text-center py-7">
      <h1 class="recipe-title">เพิ่มสูตรอาหาร</h1>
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

    <!-- FORM -->
    <v-container class="d-flex justify-center">
      <v-card
        class="form-card pa-6"
        max-width="700"
        elevation="10"
      >
        <v-card-text>

          <v-text-field
            v-model="recipe.menuID"
            label="รหัสเมนู"
            type="number"
            variant="outlined"
          />

          <v-text-field
            v-model="recipe.menuN"
            label="ชื่อสูตร"
            variant="outlined"
            class="mt-3"
          />

          <v-textarea
            v-model="recipe.menuR"
            label="วิธีทำ"
            rows="5"
            variant="outlined"
            class="mt-3"
          />

          <v-text-field
            v-model="recipe.menuC"
            label="หมวดหมู่"
            variant="outlined"
            class="mt-3"
          />

          <v-btn
            block
            color="success"
            size="large"
            class="mt-6"
            @click="saveRecipe"
          >
            บันทึกสูตรอาหาร
          </v-btn>

        </v-card-text>
      </v-card>
    </v-container>

    <div class="bottom-bar"></div>

  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

definePageMeta({
  layout: 'admin_layout'
})

const router = useRouter()

const recipe = ref({
  menuID: '',
  menuN: '',
  menuR: '',
  menuC: ''
})

const goBack = () => {
  router.back()
}

const saveRecipe = async () => {

  // ✅ ตรวจสอบข้อมูลก่อนบันทึก
  if (!recipe.value.menuID ||
      !recipe.value.menuN ||
      !recipe.value.menuR ||
      !recipe.value.menuC) {

    Swal.fire("กรอกข้อมูลไม่ครบ", "กรุณากรอกข้อมูลให้ครบทุกช่อง", "warning")
    return
  }

  const res = await $fetch('/api/recipe', {
    method: 'POST',
    body: {
      fn: 'insert',
      recipe: recipe.value
    }
  })

  if (res.status) {
    Swal.fire("สำเร็จ", "บันทึกเรียบร้อย", "success")
    router.push('/recipes')
  } else {
    Swal.fire("ผิดพลาด", res.message || "เกิดข้อผิดพลาด", "error")
  }
}
</script>

<style scoped>
.recipe-title {
  font-size: 36px;
  font-weight: 800;
  color: #da802b;
}

.form-card {
  border-radius: 20px;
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
