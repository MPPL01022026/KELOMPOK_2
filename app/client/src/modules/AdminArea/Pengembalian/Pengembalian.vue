<template>
  <div>
    <BaseTable
      :columns="columns"
      :data="paginatedRentals"
      :loading="loading"
      row-key="id_penyewaan"
      :show-add="false"
      :show-search="false"
      empty-title="Tidak ada sepeda yang perlu dikembalikan"
      empty-text="Semua sewa sudah selesai."
      :pagination="pagination"
      @page-change="setPage"
    >
      <template #cell-sepeda="{ row }">
        <p class="font-medium">{{ row.sepeda?.nama_sepeda || '-' }}</p>
        <p class="text-xs text-ink-mute tabular-nums">{{ row.id_sepeda }}</p>
      </template>
      <template #cell-pelanggan="{ row }">{{ row.pelanggan?.nama || '-' }}</template>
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
      <template #row-actions="{ row }">
        <BaseButton
          variant="secondary"
          size="sm"
          :aria-label="`Terima pengembalian ${row.sepeda?.nama_sepeda || row.id_sepeda}`"
          @click="openReturn(row)"
        >
          Terima kembali
        </BaseButton>
      </template>
    </BaseTable>

    <Dialog
      :show="showForm"
      title="Terima pengembalian"
      :description="selected ? `${selected.sepeda?.nama_sepeda || selected.id_sepeda}, disewa ${selected.pelanggan?.nama || '-'}` : ''"
      @close="showForm = false"
    >
      <form class="space-y-5" @submit.prevent="submitReturn">
        <fieldset>
          <legend class="field-label">Kondisi saat dikembalikan</legend>
          <div class="grid grid-cols-3 gap-2">
            <label
              v-for="k in kondisiOptions"
              :key="k.value"
              :class="[
                'flex cursor-pointer flex-col items-center gap-1 rounded-lg border px-2 py-3 text-center text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink',
                form.kondisi_kembali === k.value ? k.active : 'border-line text-ink-soft hover:bg-chalk',
              ]"
            >
              <input v-model="form.kondisi_kembali" type="radio" :value="k.value" class="sr-only" />
              <span class="font-medium">{{ k.value }}</span>
            </label>
          </div>
          <p class="field-hint">{{ outcome }}</p>
        </fieldset>
        <div>
          <label for="k-catatan" class="field-label">Catatan (opsional)</label>
          <textarea
            id="k-catatan"
            v-model="form.catatan"
            rows="3"
            placeholder="Misalnya: rem depan kendor"
            class="field-input"
          ></textarea>
        </div>
        <div class="flex justify-end gap-2">
          <BaseButton variant="secondary" @click="showForm = false">Batal</BaseButton>
          <BaseButton type="submit" :loading="saving">Simpan pengembalian</BaseButton>
        </div>
      </form>
    </Dialog>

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
import Dialog from '@/components/Modal/Dialog.vue'
import Notification from '@/components/Modal/Notification.vue'
import { useClientPagination } from '@/composables/useClientPagination'
import { useNotification } from '@/composables/useNotification'
import { useNow } from '@/composables/useNow'
import { createPengembalian, getPenyewaan } from '@/service/hazza'
import { formatDateTime, sisaWaktu } from '@/utils/format'

const activeRentals = ref<any[]>([])
const loading = ref(false)
const saving = ref(false)
const now = useNow()
const columns: TableColumn[] = [
  { key: 'sepeda', label: 'Sepeda' },
  { key: 'pelanggan', label: 'Pelanggan' },
  { key: 'batas_waktu', label: 'Batas kembali' },
]
const { pagination, paginatedData: paginatedRentals, setPage } = useClientPagination(activeRentals)
const showForm = ref(false)
const selected = ref<any | null>(null)
const kondisiOptions = [
  { value: 'Baik', active: 'border-ok bg-ok-bg text-ok' },
  { value: 'Perlu Perawatan', active: 'border-warn bg-warn-bg text-warn' },
  { value: 'Rusak', active: 'border-stop bg-stop-bg text-stop' },
]
const form = ref({ kondisi_kembali: 'Baik', catatan: '' })

const outcome = computed(() =>
  form.value.kondisi_kembali === 'Baik'
    ? 'Sepeda langsung tersedia untuk disewa lagi.'
    : 'Sepeda ditandai tidak tersedia sampai kondisinya diubah di menu Sepeda.',
)

const { showNotification, notificationType, notificationMessage, displayNotification, hideNotification } =
  useNotification()

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getPenyewaan('Berjalan')
    activeRentals.value = res.data || []
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data sewa gagal dimuat', 'error')
  } finally {
    loading.value = false
  }
}

const openReturn = (rental: any) => {
  selected.value = rental
  form.value = { kondisi_kembali: 'Baik', catatan: '' }
  showForm.value = true
}

const submitReturn = async () => {
  if (!selected.value) return
  saving.value = true
  try {
    await createPengembalian({
      id_penyewaan: selected.value.id_penyewaan,
      kondisi_kembali: form.value.kondisi_kembali,
      catatan: form.value.catatan,
    })
    showForm.value = false
    selected.value = null
    await fetchData()
    displayNotification('Pengembalian disimpan', 'success')
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Pengembalian gagal disimpan', 'error')
  } finally {
    saving.value = false
  }
}

onMounted(fetchData)
</script>
