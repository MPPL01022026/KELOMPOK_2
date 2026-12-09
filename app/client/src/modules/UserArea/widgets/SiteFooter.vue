<template>
  <footer class="bg-ink text-white">
    <div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <BrandMark inverse />
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
          Sewa, jual, dan servis sepeda di Gampong Sidodadi.
        </p>
      </div>
      <div class="text-sm">
        <h2 class="font-medium">Alamat</h2>
        <p class="mt-2 leading-relaxed text-white/60">
          Jalan Murni, Gampong Sidodadi<br />Dekat Mie Rasa 2
        </p>
      </div>
      <div class="text-sm">
        <h2 class="font-medium">Kabar terbaru</h2>
        <a
          href="https://www.tiktok.com/@hazza.renthal_sepeda"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-2 inline-block text-white/60 underline decoration-white/25 underline-offset-4 hover:text-signal hover:decoration-signal"
        >
          TikTok @hazza.renthal_sepeda
        </a>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:justify-between sm:px-8">
        <p>© {{ year }} Hazza Bike</p>
        <RouterLink to="/login" class="hover:text-white">Masuk petugas</RouterLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BrandMark from '@/components/BrandMark.vue'

const year = new Date().getFullYear()
</script>
