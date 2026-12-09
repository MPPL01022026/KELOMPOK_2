<template>
  <div class="space-y-5">
    <!-- Form sewa baru, dibuat seperti karcis -->
    <section class="panel overflow-hidden">
      <form class="grid lg:grid-cols-[minmax(0,1fr)_17rem]" @submit.prevent="createRental">
        <div class="space-y-4 p-5 sm:p-6">
          <h2 class="font-display text-lg font-semibold">Sewa baru</h2>
          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label for="r-sepeda" class="field-label">Sepeda</label>
              <select id="r-sepeda" v-model="form.id_sepeda" class="field-select">
                <option value="" disabled>
                  {{ availableBikes.length ? 'Pilih sepeda' : 'Tidak ada sepeda tersedia' }}
                </option>
                <option v-for="bike in availableBikes" :key="bike.id_sepeda" :value="bike.id_sepeda">
                  {{ bike.nama_sepeda }} ({{ bike.id_sepeda }})
                </option>
              </select>
              <p class="field-hint">{{ availableBikes.length }} sepeda siap disewa.</p>
            </div>
            <div>
              <label for="r-pelanggan" class="field-label">Pelanggan</label>
              <select id="r-pelanggan" v-model="form.id_pelanggan" class="field-select">
                <option value="" disabled>Pilih pelanggan</option>
                <option v-for="p in pelanggan" :key="p.id_pelanggan" :value="p.id_pelanggan">
                  {{ p.nama }}{{ p.no_hp ? ` (${p.no_hp})` : '' }}
                </option>
              </select>
              <p class="field-hint">Pelanggan baru? Tambahkan dulu di menu Pelanggan.</p>
            </div>
          </div>
        </div>

        <div
          class="ticket relative flex flex-col justify-between gap-4 border-t border-dashed border-line bg-chalk/60 p-5 sm:p-6 lg:border-l lg:border-t-0"
        >
          <dl class="space-y-2 text-sm">
            <div class="flex justify-between">
              <dt class="text-ink-mute">Tarif</dt>
              <dd class="font-medium tabular-nums">Rp30.000</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-ink-mute">Durasi</dt>
              <dd class="font-medium">6 jam</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-ink-mute">Kembali paling lambat</dt>
              <dd class="font-medium tabular-nums">{{ formatTime(deadline) }}</dd>
            </div>
          </dl>
          <BaseButton type="submit" full-width size="lg" :loading="saving" :disabled="!availableBikes.length">
            Catat sewa
          </BaseButton>
        </div>
      </form>
    </section>

    <BaseTable
      title="Sedang disewa"
      :columns="columns"
      :data="paginatedRentals"
      :loading="loading"
      row-key="id_penyewaan"
      :show-add="false"
      :show-actions="false"
      :show-search="false"
      empty-title="Tidak ada sewa berjalan"
      empty-text="Sewa yang dicatat lewat form di atas akan muncul di sini."
      :pagination="pagination"
      @page-change="setPage"
    >
      <template #cell-sepeda="{ row }">
        <p class="font-medium">{{ row.sepeda?.nama_sepeda || '-' }}</p>
        <p class="text-xs text-ink-mute tabular-nums">{{ row.id_sepeda }}</p>
      </template>
      <template #cell-pelanggan="{ row }">{{ row.pelanggan?.nama || '-' }}</template>
      <template #cell-waktu_sewa="{ value }">
        <span class="tabular-nums">{{ formatDateTime(value) }}</span>
      </template>
      <template #cell-batas_waktu="{ value }">
        <p class="tabular-nums">{{ formatDateTime(value) }}</p>
        <p
          :class="[
            'text-xs font-medium',
            sisaWaktu(value, now).late ? 'text-stop' : sisaWaktu(value, now).soon ? 'text-warn' : 'text-ink-mute',
          ]"
        >
          {{ sisaWaktu(value, now).label }}
        </p>
      </template>
      <template #cell-tarif="{ value }">
        <span class="tabular-nums">{{ formatRupiah(value) }}</span>
      </template>
      <template #cell-status_transaksi="{ value }">
        <StatusBadge :value="value" />
      </template>
    </BaseTable>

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
import BaseButton from '@/components/Button/BaseButton.vue'
import BaseTable, { type TableColumn } from '@/components/Table/BaseTable.vue'
import Notification from '@/components/Modal/Notification.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useClientPagination } from '@/composables/useClientPagination'
import { useNotification } from '@/composables/useNotification'
import { useNow } from '@/composables/useNow'
import { createPenyewaan, getPelanggan, getPenyewaan, getSepeda } from '@/service/hazza'
import { formatDateTime, formatRupiah, formatTime, sisaWaktu } from '@/utils/format'

const bikes = ref<any[]>([])
const pelanggan = ref<any[]>([])
const activeRentals = ref<any[]>([])
const loading = ref(false)
const saving = ref(false)
const now = useNow()
const columns: TableColumn[] = [
  { key: 'sepeda', label: 'Sepeda' },
  { key: 'pelanggan', label: 'Pelanggan' },
  { key: 'waktu_sewa', label: 'Mulai' },
  { key: 'batas_waktu', label: 'Batas kembali' },
  { key: 'tarif', label: 'Tarif' },
  { key: 'status_transaksi', label: 'Status' },
]
const { pagination, paginatedData: paginatedRentals, setPage } = useClientPagination(activeRentals)
const form = ref({ id_sepeda: '', id_pelanggan: '' })

const { showNotification, notificationType, notificationMessage, displayNotification, hideNotification } =
  useNotification()

const availableBikes = computed(() => bikes.value.filter((b) => b.status === 'Tersedia'))

// Perkiraan batas kembali jika sewa dicatat sekarang (server tetap yang menentukan)
const deadline = computed(() => new Date(now.value + 6 * 60 * 60 * 1000))

const fetchData = async () => {
  loading.value = true
  try {
    const [sepedaRes, pelangganRes, rentalRes] = await Promise.all([
      getSepeda(),
      getPelanggan(),
      getPenyewaan('Berjalan'),
    ])
    bikes.value = sepedaRes.data || []
    pelanggan.value = pelangganRes.data || []
    activeRentals.value = rentalRes.data || []
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data penyewaan gagal dimuat', 'error')
  } finally {
    loading.value = false
  }
}

const createRental = async () => {
  if (!form.value.id_sepeda || !form.value.id_pelanggan) {
    displayNotification('Pilih sepeda dan pelanggan terlebih dulu', 'error')
    return
  }

  saving.value = true
  try {
    await createPenyewaan(form.value)
    form.value = { id_sepeda: '', id_pelanggan: '' }
    await fetchData()
    displayNotification('Sewa dicatat', 'success')
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Sewa gagal dicatat', 'error')
  } finally {
    saving.value = false
  }
}

onMounted(fetchData)
</script>

<style scoped>
/* Lubang setengah lingkaran di sambungan, seperti karcis sobek */
@media (min-width: 1024px) {
  .ticket::before,
  .ticket::after {
    content: '';
    position: absolute;
    left: -9px;
    width: 18px;
    height: 18px;
    border-radius: 999px;
    background: var(--color-chalk);
    border: 1px solid var(--color-line);
  }
  .ticket::before {
    top: -10px;
  }
  .ticket::after {
    bottom: -10px;
  }
}
</style>
