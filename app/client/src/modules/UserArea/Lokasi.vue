<template>
  <main class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
    <h1 class="max-w-2xl font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
      Mampir ke toko
    </h1>
    <p class="mt-4 max-w-xl text-lg text-ink-soft">
      Penyewaan hanya dilayani langsung di toko. Cari bangunan dekat Mie Rasa 2.
    </p>

    <div class="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
      <div class="bg-white p-7">
        <MapPin class="h-6 w-6" :stroke-width="1.6" aria-hidden="true" />
        <h2 class="mt-5 font-medium">Alamat</h2>
        <p class="mt-1 leading-relaxed text-ink-soft">Jalan Murni, Gampong Sidodadi<br />Dekat Mie Rasa 2</p>
        <a
          :href="mapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 inline-block text-sm font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-signal"
        >
          Buka di Google Maps
        </a>
      </div>
      <div class="bg-white p-7">
        <Clock class="h-6 w-6" :stroke-width="1.6" aria-hidden="true" />
        <h2 class="mt-5 font-medium">Jam buka</h2>
        <p class="mt-1 leading-relaxed text-ink-soft">
          Setiap hari. Untuk memastikan toko sedang buka, kirim pesan lewat TikTok.
        </p>
      </div>
      <div class="bg-white p-7">
        <MessageCircle class="h-6 w-6" :stroke-width="1.6" aria-hidden="true" />
        <h2 class="mt-5 font-medium">Hubungi kami</h2>
        <a
          href="https://www.tiktok.com/@hazza.renthal_sepeda"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-1 inline-block text-ink-soft underline decoration-line decoration-2 underline-offset-4 hover:text-ink hover:decoration-signal"
        >
          TikTok @hazza.renthal_sepeda
        </a>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { Clock, MapPin, MessageCircle } from 'lucide-vue-next'

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Jalan Murni, Gampong Sidodadi')
</script>
