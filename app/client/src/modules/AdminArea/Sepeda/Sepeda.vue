<template>
  <div>
    <BaseTable
      :columns="columns"
      :data="paginatedBikes"
      :loading="loading"
      row-key="id_sepeda"
      add-label="Tambah sepeda"
      search-placeholder="Cari ID, nama, atau jenis"
      empty-title="Belum ada sepeda"
      empty-text="Tambahkan sepeda pertama agar bisa mulai dicatat penyewaannya."
      :pagination="pagination"
      @add="openAdd"
      @search="fetchBikes"
      @page-change="setPage"
    >
      <template #cell-nama_sepeda="{ row }">
        <p class="font-medium">{{ row.nama_sepeda }}</p>
        <p class="text-xs text-ink-mute tabular-nums">{{ row.id_sepeda }}</p>
      </template>
      <template #cell-jenis="{ value }">
        <span :class="value ? '' : 'text-ink-mute'">{{ value || '-' }}</span>
      </template>
      <template #cell-status="{ row }">
        <select
          :value="row.status"
          :aria-label="`Status sepeda ${row.id_sepeda}`"
          :class="['pill-select', tone[row.status]]"
          @change="changeStatus(row, $event)"
        >
          <option v-for="status in statusOptions" :key="status" :value="status">{{ status }}</option>
        </select>
      </template>
      <template #cell-kondisi="{ row }">
        <select
          :value="row.kondisi"
          :aria-label="`Kondisi sepeda ${row.id_sepeda}`"
          :class="['pill-select', tone[row.kondisi]]"
          @change="changeKondisi(row, $event)"
        >
          <option v-for="kondisi in kondisiOptions" :key="kondisi" :value="kondisi">{{ kondisi }}</option>
        </select>
      </template>
      <template #row-actions="{ row }">
        <button
          type="button"
          class="rounded-md px-2.5 py-1.5 text-sm text-ink-soft hover:bg-chalk hover:text-ink"
          :aria-label="`Ubah sepeda ${row.id_sepeda}`"
          @click="openEdit(row)"
        >
          Ubah
        </button>
        <button
          type="button"
          class="rounded-md px-2.5 py-1.5 text-sm text-stop hover:bg-stop-bg"
          :aria-label="`Hapus sepeda ${row.id_sepeda}`"
          @click="remove(row)"
        >
          Hapus
        </button>
      </template>
    </BaseTable>

    <Dialog
      :show="showForm"
      :title="editing ? 'Ubah sepeda' : 'Tambah sepeda'"
      :description="editing ? `ID ${editing.id_sepeda}` : 'Sepeda baru otomatis berstatus Tersedia dan kondisi Baik.'"
      @close="showForm = false"
    >
      <form class="space-y-4" @submit.prevent="saveForm">
        <div v-if="!editing">
          <label for="f-id" class="field-label">ID sepeda</label>
          <input id="f-id" v-model="form.id_sepeda" placeholder="HZB-001" class="field-input" />
          <p class="field-hint">Tidak bisa diubah setelah disimpan.</p>
        </div>
        <div>
          <label for="f-nama" class="field-label">Nama sepeda</label>
          <input id="f-nama" v-model="form.nama_sepeda" placeholder="Seli Urban Fold" class="field-input" />
        </div>
        <div>
          <label for="f-jenis" class="field-label">Jenis</label>
          <input id="f-jenis" v-model="form.jenis" placeholder="Sepeda lipat" class="field-input" />
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <BaseButton variant="secondary" @click="showForm = false">Batal</BaseButton>
          <BaseButton type="submit" :loading="saving">
            {{ editing ? 'Simpan perubahan' : 'Tambah sepeda' }}
          </BaseButton>
        </div>
      </form>
    </Dialog>

    <Confirmation :show-confirm-dialog="showConfirmDialog" :confirm-title="confirmTitle" :confirm-message="confirmMessage">
      <BaseButton variant="secondary" size="sm" @click="cancel">Batal</BaseButton>
      <BaseButton variant="danger" size="sm" @click="confirm">Hapus sepeda</BaseButton>
    </Confirmation>

    <Notification
      :show-notification="showNotification"
      :notification-type="notificationType"
      :notification-message="notificationMessage"
      @close="hideNotification"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import BaseButton from '@/components/Button/BaseButton.vue'
import BaseTable, { type TableColumn } from '@/components/Table/BaseTable.vue'
import Confirmation from '@/components/Modal/Confirmation.vue'
import Dialog from '@/components/Modal/Dialog.vue'
import Notification from '@/components/Modal/Notification.vue'
import { useConfirmation } from '@/composables/useConfirmation'
import { useClientPagination } from '@/composables/useClientPagination'
import { useNotification } from '@/composables/useNotification'
import {
  createSepeda,
  deleteSepeda,
  getSepeda,
  updateKondisiSepeda,
  updateSepeda,
  updateStatusSepeda,
} from '@/service/hazza'

const bikes = ref<any[]>([])
const loading = ref(false)
const saving = ref(false)
const search = ref('')
const columns: TableColumn[] = [
  { key: 'nama_sepeda', label: 'Sepeda' },
  { key: 'jenis', label: 'Jenis' },
  { key: 'status', label: 'Status' },
  { key: 'kondisi', label: 'Kondisi' },
]
const { pagination, paginatedData: paginatedBikes, setPage } = useClientPagination(bikes)
const showForm = ref(false)
const editing = ref<any | null>(null)
const form = ref({ id_sepeda: '', nama_sepeda: '', jenis: '' })
const statusOptions = ['Tersedia', 'Disewa', 'Tidak Tersedia']
const kondisiOptions = ['Baik', 'Perlu Perawatan', 'Rusak']

const tone: Record<string, string> = {
  Tersedia: 'bg-ok-bg text-ok',
  Baik: 'bg-ok-bg text-ok',
  Disewa: 'bg-ride-bg text-ride',
  'Perlu Perawatan': 'bg-warn-bg text-warn',
  'Tidak Tersedia': 'bg-stop-bg text-stop',
  Rusak: 'bg-stop-bg text-stop',
}

const { showNotification, notificationType, notificationMessage, displayNotification, hideNotification } =
  useNotification()

const { showConfirmDialog, confirmTitle, confirmMessage, displayConfirmation, confirm, cancel } =
  useConfirmation()

const fetchBikes = async (query = search.value) => {
  search.value = query
  loading.value = true
  try {
    const res = await getSepeda({ search: query || undefined })
    bikes.value = res.data || []
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data sepeda gagal dimuat', 'error')
  } finally {
    loading.value = false
  }
}

const openAdd = () => {
  editing.value = null
  form.value = { id_sepeda: '', nama_sepeda: '', jenis: '' }
  showForm.value = true
}

const openEdit = (bike: any) => {
  editing.value = bike
  form.value = { id_sepeda: bike.id_sepeda, nama_sepeda: bike.nama_sepeda, jenis: bike.jenis || '' }
  showForm.value = true
}

const saveForm = async () => {
  if (!editing.value && !form.value.id_sepeda) {
    displayNotification('Isi ID sepeda terlebih dulu', 'error')
    return
  }
  if (!form.value.nama_sepeda) {
    displayNotification('Isi nama sepeda terlebih dulu', 'error')
    return
  }

  const isEdit = !!editing.value
  saving.value = true
  try {
    if (isEdit) {
      await updateSepeda(editing.value.id_sepeda, {
        nama_sepeda: form.value.nama_sepeda,
        jenis: form.value.jenis,
      })
    } else {
      await createSepeda({
        id_sepeda: form.value.id_sepeda,
        nama_sepeda: form.value.nama_sepeda,
        jenis: form.value.jenis,
      })
    }
    showForm.value = false
    await fetchBikes()
    displayNotification(isEdit ? 'Perubahan sepeda disimpan' : 'Sepeda ditambahkan', 'success')
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data sepeda gagal disimpan', 'error')
  } finally {
    saving.value = false
  }
}

const remove = (bike: any) => {
  displayConfirmation(
    'Hapus sepeda?',
    `<b>${bike.nama_sepeda}</b> (${bike.id_sepeda}) akan dihapus dari armada. Sepeda yang sudah punya riwayat sewa tidak bisa dihapus.`,
    async () => {
      try {
        await deleteSepeda(bike.id_sepeda)
        await fetchBikes()
        displayNotification('Sepeda dihapus', 'success')
      } catch (e: any) {
        displayNotification(e.response?.data?.message || 'Sepeda gagal dihapus', 'error')
      }
    },
  )
}

const changeStatus = async (bike: any, event: Event) => {
  const status = (event.target as HTMLSelectElement).value
  try {
    await updateStatusSepeda(bike.id_sepeda, status)
    await fetchBikes()
    displayNotification(`${bike.nama_sepeda} sekarang ${status.toLowerCase()}`, 'success')
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Status gagal diubah', 'error')
  }
}

const changeKondisi = async (bike: any, event: Event) => {
  const kondisi = (event.target as HTMLSelectElement).value
  try {
    await updateKondisiSepeda(bike.id_sepeda, kondisi)
    await fetchBikes()
    displayNotification(`Kondisi ${bike.nama_sepeda} diubah ke ${kondisi.toLowerCase()}`, 'success')
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Kondisi gagal diubah', 'error')
  }
}

onMounted(fetchBikes)
</script>

<style scoped>
.pill-select {
  appearance: none;
  height: 1.875rem;
  border: 0;
  border-radius: 999px;
  padding: 0 1.75rem 0 0.75rem;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2317203a' opacity='.45'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z' clip-rule='evenodd'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
  background-size: 1rem;
}

.pill-select:hover {
  filter: brightness(0.97);
}

.pill-select option {
  background: #fff;
  color: var(--color-ink);
}
</style>
