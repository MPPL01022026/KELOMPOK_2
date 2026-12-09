<template>
  <header class="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8" aria-label="Navigasi utama">
      <RouterLink to="/" aria-label="Hazza Bike, beranda">
        <BrandMark />
      </RouterLink>
      <ul class="flex items-center gap-1 text-sm">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="rounded-lg px-3 py-2 text-ink-soft transition-colors hover:bg-chalk hover:text-ink"
            exact-active-class="!text-ink font-medium bg-chalk"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BrandMark from '@/components/BrandMark.vue'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/lokasi', label: 'Lokasi' },
]
</script>
