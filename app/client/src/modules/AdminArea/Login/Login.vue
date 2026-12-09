<template>
  <div class="grid min-h-screen bg-white lg:grid-cols-[1fr_1.1fr]">
    <div class="flex flex-col px-6 py-8 sm:px-12">
      <RouterLink to="/" class="self-start" aria-label="Kembali ke beranda Hazza Bike">
        <BrandMark />
      </RouterLink>

      <div class="my-auto w-full max-w-sm self-center py-12">
        <h1 class="font-display text-3xl font-semibold tracking-tight">Masuk sebagai petugas</h1>
        <p class="mt-2 text-ink-mute">Untuk mencatat sewa, pengembalian, dan kondisi sepeda.</p>

        <form class="mt-8 space-y-4" novalidate @submit.prevent="handleLogin">
          <div>
            <label for="username" class="field-label">Username</label>
            <input
              id="username"
              v-model="username"
              type="text"
              autocomplete="username"
              class="field-input h-11"
            />
          </div>
          <div>
            <label for="password" class="field-label">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              autocomplete="current-password"
              class="field-input h-11"
            />
          </div>

          <p v-if="errorMsg" class="rounded-lg bg-stop-bg px-3 py-2 text-sm text-stop" role="alert">
            {{ errorMsg }}
          </p>

          <BaseButton type="submit" size="lg" full-width :loading="loading">Masuk</BaseButton>
        </form>

        <p v-if="isDev" class="mt-6 text-sm text-ink-mute">Akun bawaan: admin / admin</p>
      </div>
    </div>

    <!-- Panel visual: hanya tampil di layar lebar -->
    <div class="relative hidden overflow-hidden bg-ink lg:block" aria-hidden="true">
      <svg class="absolute inset-0 h-full w-full" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">
        <!-- marka jalan -->
        <g stroke="#ffc629" stroke-width="10" stroke-linecap="round" opacity=".9">
          <line x1="300" y1="-20" x2="300" y2="60" />
          <line x1="300" y1="130" x2="300" y2="210" />
          <line x1="300" y1="280" x2="300" y2="360" />
          <line x1="300" y1="430" x2="300" y2="510" />
          <line x1="300" y1="580" x2="300" y2="660" />
          <line x1="300" y1="730" x2="300" y2="810" />
        </g>
        <g stroke="#ffffff" stroke-opacity=".12" stroke-width="3">
          <line x1="90" y1="0" x2="90" y2="800" />
          <line x1="510" y1="0" x2="510" y2="800" />
        </g>
      </svg>
      <div class="absolute inset-x-0 bottom-0 p-12 text-white">
        <p class="font-display text-4xl font-semibold leading-tight">Rp30.000<br />untuk 6 jam.</p>
        <p class="mt-3 max-w-xs text-white/60">Tarif yang sama untuk semua sepeda di Hazza Bike.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseButton from '@/components/Button/BaseButton.vue'
import BrandMark from '@/components/BrandMark.vue'
import api from '@/service/api'

const router = useRouter()
const username = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)
const isDev = import.meta.env.DEV

const handleLogin = async () => {
  errorMsg.value = ''
  if (!username.value || !password.value) {
    errorMsg.value = 'Isi username dan password.'
    return
  }

  loading.value = true
  try {
    const res = await api.post('/auth/login', {
      username: username.value,
      password: password.value,
    })
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    router.push('/admin-area')
  } catch (err: any) {
    errorMsg.value = err.response?.data?.message || 'Server tidak merespons. Pastikan backend berjalan di port 3001.'
  } finally {
    loading.value = false
  }
}
</script>
