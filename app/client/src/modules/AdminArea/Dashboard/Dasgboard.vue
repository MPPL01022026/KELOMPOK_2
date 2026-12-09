<template>
  <div class="space-y-5">
    <div v-if="loading && !summary" class="panel flex justify-center py-20">
      <LoadingSpinner label="Memuat armada" />
    </div>

    <template v-else-if="summary">
      <!-- Ringkasan armada -->
      <section class="panel grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p class="text-sm text-ink-mute">Total armada</p>
          <p class="mt-1 font-display text-5xl font-semibold leading-none tracking-tight tabular-nums">
            {{ summary.sepeda.total }}
            <span class="text-xl font-medium text-ink-mute">sepeda</span>
          </p>

          <div
            class="mt-5 flex h-3 w-full gap-[3px] overflow-hidden rounded-full bg-chalk"
            role="img"
            :aria-label="`${summary.sepeda.tersedia} tersedia, ${summary.sepeda.disewa} disewa, ${summary.sepeda.tidak_tersedia} tidak tersedia`"
          >
            <div
              v-for="seg in segments.filter((s) => s.value > 0)"
              :key="seg.key"
              :class="seg.bar"
              :style="{ width: pct(seg.value) }"
              class="h-full transition-[width] duration-500"
            ></div>
          </div>

          <ul class="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li v-for="seg in segments" :key="seg.key" class="flex items-center gap-2">
              <span :class="['h-2.5 w-2.5 rounded-sm', seg.bar]" aria-hidden="true"></span>
              <span class="text-ink-soft">{{ seg.label }}</span>
              <span class="font-semibold tabular-nums">{{ seg.value }}</span>
            </li>
          </ul>
        </div>

        <dl class="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line text-sm lg:w-[22rem]">
          <div class="bg-white p-3.5">
            <dt class="text-ink-mute">Sewa jalan</dt>
            <dd class="mt-1 font-display text-2xl font-semibold tabular-nums">{{ summary.transaksi.berjalan }}</dd>
          </div>
          <div class="bg-white p-3.5">
            <dt class="text-ink-mute">Selesai</dt>
            <dd class="mt-1 font-display text-2xl font-semibold tabular-nums">{{ summary.transaksi.selesai }}</dd>
          </div>
          <div class="bg-white p-3.5">
            <dt class="text-ink-mute">Pelanggan</dt>
            <dd class="mt-1 font-display text-2xl font-semibold tabular-nums">{{ summary.pelanggan }}</dd>
          </div>
        </dl>
      </section>

      <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <!-- Papan armada: tiap sepeda sebagai satu kartu -->
        <section class="panel p-5 sm:p-6">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="font-display text-lg font-semibold">Papan armada</h2>
              <p class="text-sm text-ink-mute">
                <template v-if="needsCare > 0">{{ needsCare }} sepeda perlu dicek kondisinya.</template>
                <template v-else>Semua sepeda dalam kondisi baik.</template>
              </p>
            </div>
            <div class="flex flex-wrap gap-1 rounded-lg bg-chalk p-1 text-sm" role="tablist" aria-label="Saring status">
              <button
                v-for="f in filters"
                :key="f.value"
                type="button"
                role="tab"
                :aria-selected="filter === f.value"
                :class="[
                  'rounded-md px-3 py-1 transition-colors',
                  filter === f.value ? 'bg-white font-medium text-ink shadow-sm' : 'text-ink-soft hover:text-ink',
                ]"
                @click="filter = f.value"
              >
                {{ f.label }}
              </button>
            </div>
          </div>

          <p v-if="filteredBikes.length === 0" class="mt-8 py-8 text-center text-sm text-ink-mute">
            Tidak ada sepeda dengan status ini.
          </p>

          <ul v-else class="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
            <li
              v-for="bike in filteredBikes"
              :key="bike.id_sepeda"
              :class="[
                'relative overflow-hidden rounded-xl border bg-white p-3.5 pt-4',
                bike.status === 'Tersedia' ? 'border-line' : '',
                bike.status === 'Disewa' ? 'border-ride/30' : '',
                bike.status === 'Tidak Tersedia' ? 'border-stop/30' : '',
              ]"
            >
              <span
                :class="['absolute inset-x-0 top-0 h-1', statusBar[bike.status] || 'bg-line']"
                aria-hidden="true"
              ></span>
              <p class="text-xs text-ink-mute tabular-nums">{{ bike.id_sepeda }}</p>
              <p class="mt-0.5 truncate font-medium" :title="bike.nama_sepeda">{{ bike.nama_sepeda }}</p>
              <p class="truncate text-xs text-ink-mute">{{ bike.jenis || 'Jenis belum diisi' }}</p>
              <div class="mt-3 flex flex-wrap items-center gap-1.5">
                <span :class="['text-xs font-medium', statusText[bike.status]]">{{ bike.status }}</span>
                <span
                  v-if="bike.kondisi !== 'Baik'"
                  :class="[
                    'rounded px-1.5 py-px text-[11px] font-medium',
                    bike.kondisi === 'Rusak' ? 'bg-stop-bg text-stop' : 'bg-warn-bg text-warn',
                  ]"
                >
                  {{ bike.kondisi }}
                </span>
              </div>
            </li>
          </ul>
        </section>

        <!-- Sewa yang sedang berjalan -->
        <section class="panel flex flex-col p-5 sm:p-6">
          <h2 class="font-display text-lg font-semibold">Sedang disewa</h2>
          <p class="text-sm text-ink-mute">Urut dari yang paling dekat batas waktunya.</p>

          <p v-if="activeRentals.length === 0" class="mt-6 rounded-lg bg-chalk px-4 py-6 text-center text-sm text-ink-mute">
            Tidak ada sepeda yang sedang disewa.
          </p>

          <ol v-else class="mt-4 divide-y divide-line">
            <li v-for="r in activeRentals" :key="r.id_penyewaan" class="py-3 first:pt-0 last:pb-0">
              <div class="flex items-baseline justify-between gap-3">
                <p class="truncate font-medium">{{ r.sepeda?.nama_sepeda || r.id_sepeda }}</p>
                <span
                  :class="[
                    'shrink-0 text-xs font-medium tabular-nums',
                    sisa(r).late ? 'text-stop' : sisa(r).soon ? 'text-warn' : 'text-ink-soft',
                  ]"
                >
                  {{ sisa(r).label }}
                </span>
              </div>
              <p class="mt-0.5 text-sm text-ink-mute">
                {{ r.pelanggan?.nama || '-' }}, kembali {{ formatTime(r.batas_waktu) }}
              </p>
            </li>
          </ol>
        </section>
      </div>
    </template>

    <Notification
      :show-notification="showNotification"
      :notification-type="notificationType"
      :notification-message="notificationMessage"
      @close="hideNotification"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import LoadingSpinner from '@/components/Loading/LoadingSpinner.vue'
import Notification from '@/components/Modal/Notification.vue'
import { useNotification } from '@/composables/useNotification'
import { useNow } from '@/composables/useNow'
import { getDashboard, getPenyewaan, getSepeda } from '@/service/hazza'
import { formatTime, sisaWaktu } from '@/utils/format'

const summary = ref<any | null>(null)
const bikes = ref<any[]>([])
const rentals = ref<any[]>([])
const loading = ref(false)
const filter = ref<string>('semua')
const now = useNow()

const { showNotification, notificationType, notificationMessage, displayNotification, hideNotification } =
  useNotification()

const filters = [
  { value: 'semua', label: 'Semua' },
  { value: 'Tersedia', label: 'Tersedia' },
  { value: 'Disewa', label: 'Disewa' },
  { value: 'Tidak Tersedia', label: 'Tidak tersedia' },
]

const statusBar: Record<string, string> = {
  Tersedia: 'bg-ok',
  Disewa: 'bg-ride',
  'Tidak Tersedia': 'bg-stop',
}

const statusText: Record<string, string> = {
  Tersedia: 'text-ok',
  Disewa: 'text-ride',
  'Tidak Tersedia': 'text-stop',
}

const segments = computed(() => {
  if (!summary.value) return []
  const s = summary.value.sepeda
  return [
    { key: 'tersedia', label: 'Tersedia', value: s.tersedia, bar: 'bg-ok' },
    { key: 'disewa', label: 'Disewa', value: s.disewa, bar: 'bg-ride' },
    { key: 'tidak', label: 'Tidak tersedia', value: s.tidak_tersedia, bar: 'bg-stop' },
  ]
})

const pct = (value: number) => {
  const total = summary.value?.sepeda.total || 0
  return total ? `${(value / total) * 100}%` : '0%'
}

const needsCare = computed(() =>
  summary.value ? summary.value.kondisi.perlu_perawatan + summary.value.kondisi.rusak : 0,
)

const filteredBikes = computed(() =>
  filter.value === 'semua' ? bikes.value : bikes.value.filter((b) => b.status === filter.value),
)

const activeRentals = computed(() =>
  [...rentals.value].sort(
    (a, b) => new Date(a.batas_waktu).getTime() - new Date(b.batas_waktu).getTime(),
  ),
)

const sisa = (r: any) => sisaWaktu(r.batas_waktu, now.value)

const fetchData = async () => {
  loading.value = true
  try {
    const [dashRes, rentalRes, bikeRes] = await Promise.all([
      getDashboard(),
      getPenyewaan('Berjalan'),
      getSepeda(),
    ])
    summary.value = dashRes.data
    rentals.value = rentalRes.data || []
    bikes.value = bikeRes.data || []
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data armada gagal dimuat. Periksa koneksi ke server.', 'error')
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>
