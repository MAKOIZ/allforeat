<template>
  <div class="afe-bg justify-center align-center">
    <v-card class="glass-card" max-width="620" min-width="440" elevation="20">
      <v-card-item class="text-center py-6">
        <h2 class="afe-title mt-4">ALL FOR EAT</h2>
      </v-card-item>
      <v-card-text class="px-10 pb-12">
        <v-form ref="form" @submit.prevent="เข้าสู่ระบบ">
          <v-text-field
            v-model="ข้อมูลผู้ใช้.username"
            label="ชื่อผู้ใช้ / อีเมล"
            variant="outlined"
            prepend-inner-icon="mdi-account-circle"
            class="mb-4 afe-input"
            :rules="[v => !!v || 'กรุณากรอกชื่อผู้ใช้']"
            color="yellow"
          />

          <v-text-field
            v-model="ข้อมูลผู้ใช้.password"
            label="รหัสผ่าน"
            type="password"
            variant="outlined"
            prepend-inner-icon="mdi-lock-outline"
            class="mb-6 afe-input"
            :rules="[v => !!v || 'กรุณากรอกรหัสผ่าน']"
            color="amber"
          />

          <v-btn
            type="submit"
            block
            size="large"
            class="afe-btn"
            height="40"
            color="orange"
          >
            เข้าสู่ระบบ
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Swal from 'sweetalert2'
import { navigateTo } from '#app'

// กำหนดตัวแปรสำหรับ Form
const form = ref(null)
const ข้อมูลผู้ใช้ = ref({
  username: '',
  password: ''
})

onMounted(() => {
  // เคลียร์ค่า Validation เมื่อเปิดหน้าครั้งแรก
  if (form.value) {
    form.value.resetValidation()
  }
})

// ฟังก์ชันเข้าสู่ระบบ
async function เข้าสู่ระบบ () {
  const { valid } = await form.value.validate()
  if (!valid) return

  try {
    const response = await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        username: ข้อมูลผู้ใช้.value.username,
        password: ข้อมูลผู้ใช้.value.password
      }
    })

    if (response.success) {
      // เก็บข้อมูลลง Session
      sessionStorage.setItem(
        'user',
        JSON.stringify({
          username: response.user.username,
          fullname: response.user.fullname,
          role: response.user.role || 'Admin'
        })
      )

      // แจ้งเตือนสำเร็จ
      await Swal.fire({
        icon: 'success',
        title: 'เข้าสู่ระบบสำเร็จ',
        text: `ยินดีต้อนรับ ${response.user.fullname}`,
        background: '#0f0f0f',
        color: '#ffffff',
        confirmButtonColor: '#d4af37'
      })

      // เปลี่ยนไปหน้า recipes
      navigateTo('/recipes')
    } else {
      // แจ้งเตือนกรณีไม่สำเร็จ
      Swal.fire({
        icon: 'error',
        title: 'เข้าสู่ระบบไม่สำเร็จ',
        text: response.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
        background: '#0f0f0f',
        color: '#ffffff',
        confirmButtonColor: '#d4af37'
      })
    }
  } catch (error) {
    console.error('Login error:', error)
    Swal.fire({
      icon: 'error',
      title: 'ข้อผิดพลาด',
      text: 'ไม่สามารถเชื่อมต่อกับระบบได้',
      background: '#0f0f0f',
      color: '#ffffff',
      confirmButtonColor: '#d4af37'
    })
  }
}
</script>