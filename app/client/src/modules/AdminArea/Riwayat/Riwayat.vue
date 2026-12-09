<template>
  <div>
    <BaseTable
      :columns="columns"
      :data="paginatedRiwayat"
      :loading="loading"
      row-key="id_penyewaan"
      :show-add="false"
      :show-actions="false"
      :show-search="false"
      empty-title="Belum ada transaksi"
      :pagination="pagination"
      @page-change="setPage"
    >
      <template #filters>
        <div class="flex gap-1 rounded-lg bg-chalk p-1 text-sm" role="tablist" aria-label="Saring transaksi">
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
      </template>

      <template #cell-sepeda="{ row }">
        <p class="font-medium">{{ row.sepeda?.nama_sepeda || '-' }}</p>
        <p class="text-xs text-ink-mute tabular-nums">{{ row.id_sepeda }}</p>
      </template>
      <template #cell-pelanggan="{ row }">{{ row.pelanggan?.nama || '-' }}</template>
      <template #cell-waktu_sewa="{ row }">
        <p class="whitespace-nowrap tabular-nums">{{ formatDateTime(row.waktu_sewa) }}</p>
        <p class="whitespace-nowrap text-xs text-ink-mute tabular-nums">
          {{ row.pengembalian ? `Kembali ${formatDateTime(row.pengembalian.waktu_kembali)}` : 'Belum kembali' }}
        </p>
      </template>
      <template #cell-tarif="{ value }">
        <span class="tabular-nums">{{ formatRupiah(value) }}</span>
      </template>
      <template #cell-status_transaksi="{ value }">
        <StatusBadge :value="value" />
      </template>
      <template #cell-kondisi_kembali="{ row }">
        <StatusBadge v-if="row.pengembalian?.kondisi_kembali" :value="row.pengembalian.kondisi_kembali" />
        <span v-else class="text-ink-mute">-</span>
      </template>
      <template #cell-catatan="{ row }">
        <span
          class="line-clamp-2 max-w-[14rem]"
          :class="row.pengembalian?.catatan ? 'text-ink-soft' : 'text-ink-mute'"
          :title="row.pengembalian?.catatan"
        >
          {{ row.pengembalian?.catatan || '-' }}
        </span>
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
import BaseTable, { type TableColumn } from '@/components/Table/BaseTable.vue'
import Notification from '@/components/Modal/Notification.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useClientPagination } from '@/composables/useClientPagination'
import { useNotification } from '@/composables/useNotification'
import { getRiwayat } from '@/service/hazza'
import { formatDateTime, formatRupiah } from '@/utils/format'

const riwayat = ref<any[]>([])
const loading = ref(false)
const filter = ref('semua')
const filters = [
  { value: 'semua', label: 'Semua' },
  { value: 'Berjalan', label: 'Berjalan' },
  { value: 'Selesai', label: 'Selesai' },
]
const columns: TableColumn[] = [
  { key: 'sepeda', label: 'Sepeda' },
  { key: 'pelanggan', label: 'Pelanggan' },
  { key: 'waktu_sewa', label: 'Waktu' },
  { key: 'tarif', label: 'Tarif' },
  { key: 'status_transaksi', label: 'Status' },
  { key: 'kondisi_kembali', label: 'Kondisi kembali' },
  { key: 'catatan', label: 'Catatan' },
]

const filtered = computed(() =>
  filter.value === 'semua'
    ? riwayat.value
    : riwayat.value.filter((r) => r.status_transaksi === filter.value),
)
const { pagination, paginatedData: paginatedRiwayat, setPage } = useClientPagination(filtered)

const { showNotification, notificationType, notificationMessage, displayNotification, hideNotification } =
  useNotification()

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getRiwayat()
    riwayat.value = res.data || []
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Riwayat gagal dimuat', 'error')
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>
