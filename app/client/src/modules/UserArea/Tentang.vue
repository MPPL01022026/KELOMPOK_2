<template>
  <main class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
    <div class="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h1 class="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Toko sepeda kecil di Gampong Sidodadi.
        </h1>
        <div class="mt-8 max-w-[36rem] space-y-4 text-lg leading-relaxed text-ink-soft">
          <p>
            Hazza Bike menyewakan, menjual, dan menservis sepeda untuk siapa saja yang suka bersepeda,
            baik untuk olahraga maupun sekadar jalan-jalan sore.
          </p>
          <p>
            Setiap sepeda punya kode sendiri dan dicek kondisinya setiap kali kembali ke toko. Sepeda yang
            perlu diperbaiki tidak kami sewakan sampai selesai diservis.
          </p>
        </div>
      </div>

      <aside class="self-start rounded-2xl border border-line p-7">
        <h2 class="font-display text-xl font-semibold">Ketentuan sewa</h2>
        <dl class="mt-5 divide-y divide-line text-sm">
          <div v-for="item in rules" :key="item.term" class="flex justify-between gap-6 py-3 first:pt-0 last:pb-0">
            <dt class="text-ink-mute">{{ item.term }}</dt>
            <dd class="text-right font-medium">{{ item.detail }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </main>
</template>

<script setup lang="ts">
const rules = [
  { term: 'Tarif', detail: 'Rp30.000' },
  { term: 'Durasi', detail: '6 jam' },
  { term: 'Data yang dicatat', detail: 'Nama, nomor HP, KTP/SIM' },
  { term: 'Satu sepeda', detail: 'Untuk satu penyewa sekaligus' },
  { term: 'Saat kembali', detail: 'Kondisi sepeda dicek petugas' },
]
</script>
