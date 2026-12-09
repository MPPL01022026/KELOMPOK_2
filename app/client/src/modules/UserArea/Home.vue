<template>
  <main>
    <!-- Pembuka: tawaran utama + karcis sewa -->
    <section class="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-20">
      <div>
        <h1 class="font-display text-[clamp(2.6rem,6.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Keliling Sidodadi naik sepeda, bayar per enam jam.
        </h1>
        <p class="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
          Datang ke Hazza Bike di Jalan Murni, pilih sepeda yang tersedia, lalu langsung jalan.
          Kami juga menjual sepeda dan menerima servis.
        </p>
        <div class="mt-9 flex flex-wrap gap-3">
          <RouterLink
            to="/lokasi"
            class="inline-flex h-12 items-center rounded-lg bg-ink px-6 font-medium text-white transition-colors hover:bg-[#232e50]"
          >
            Lihat lokasi toko
          </RouterLink>
          <a
            href="#cara-sewa"
            class="inline-flex h-12 items-center rounded-lg border border-line px-6 font-medium text-ink transition-colors hover:bg-chalk"
          >
            Cara menyewa
          </a>
        </div>
      </div>

      <BikeTicket />
    </section>

    <!-- Cara menyewa: memang berurutan, jadi diberi nomor -->
    <section id="cara-sewa" class="scroll-mt-16 bg-chalk">
      <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <h2 class="max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Cara menyewa
        </h2>
        <p class="mt-3 max-w-xl text-ink-soft">Tidak perlu daftar online. Semua dicatat petugas di toko.</p>

        <ol class="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          <li v-for="(step, i) in steps" :key="step.title" class="bg-white p-7">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-full bg-signal font-display font-bold"
              aria-hidden="true"
            >
              {{ i + 1 }}
            </span>
            <h3 class="mt-6 font-display text-xl font-semibold">{{ step.title }}</h3>
            <p class="mt-2 leading-relaxed text-ink-soft">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Layanan lain -->
    <section class="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 class="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Bukan cuma sewa</h2>
          <p class="mt-3 max-w-sm text-ink-soft">
            Mau punya sepeda sendiri atau sepedamu perlu diperbaiki? Bawa saja ke toko.
          </p>
        </div>
        <div class="grid gap-8 sm:grid-cols-2">
          <div v-for="svc in services" :key="svc.title">
            <component :is="svc.icon" class="h-7 w-7 text-ink" :stroke-width="1.6" aria-hidden="true" />
            <h3 class="mt-4 font-display text-xl font-semibold">{{ svc.title }}</h3>
            <p class="mt-2 leading-relaxed text-ink-soft">{{ svc.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Ajakan berkunjung -->
    <section class="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-24">
      <div class="flex flex-col gap-6 rounded-3xl bg-signal px-7 py-10 sm:px-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 class="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Jalan Murni, Gampong Sidodadi</h2>
          <p class="mt-1 text-ink/70">Dekat Mie Rasa 2. Buka setiap hari.</p>
        </div>
        <RouterLink
          to="/lokasi"
          class="inline-flex h-12 shrink-0 items-center self-start rounded-lg bg-ink px-6 font-medium text-white transition-colors hover:bg-[#232e50] md:self-auto"
        >
          Petunjuk arah
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ShoppingBag, Wrench } from 'lucide-vue-next'
import BikeTicket from '@/components/BikeTicket.vue'

const steps = [
  {
    title: 'Datang ke toko',
    text: 'Sebutkan nama dan nomor HP. Petugas juga mencatat nomor KTP atau SIM kamu.',
  },
  {
    title: 'Pilih sepeda',
    text: 'Pilih dari sepeda yang sedang tersedia. Tarifnya Rp30.000, sepeda bisa langsung dipakai.',
  },
  {
    title: 'Kembalikan dalam 6 jam',
    text: 'Antar sepeda kembali ke toko. Petugas mengecek kondisinya, lalu sewa selesai.',
  },
]

const services = [
  {
    icon: ShoppingBag,
    title: 'Jual sepeda',
    text: 'Berbagai pilihan sepeda sesuai kebutuhanmu. Lihat dan coba langsung di toko.',
  },
  {
    icon: Wrench,
    title: 'Servis sepeda',
    text: 'Perawatan dan perbaikan di toko supaya sepeda tetap nyaman dipakai.',
  },
]
</script>
