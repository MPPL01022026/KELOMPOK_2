<template>
  <div>
    <BaseTable
      :columns="columns"
      :data="paginatedPelanggan"
      :loading="loading"
      row-key="id_pelanggan"
      search-placeholder="Cari nama, nomor HP, atau identitas"
      :show-actions="false"
      add-label="Tambah pelanggan"
      empty-title="Belum ada pelanggan"
      empty-text="Pelanggan perlu dicatat dulu sebelum bisa menyewa sepeda."
      :pagination="pagination"
      @add="openAdd"
      @search="fetchPelanggan"
      @page-change="setPage"
    >
      <template #cell-nama="{ row }">
        <div class="flex items-center gap-3">
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chalk text-xs font-semibold text-ink-soft"
            aria-hidden="true"
          >
            {{ initials(row.nama) }}
          </span>
          <span class="font-medium">{{ row.nama }}</span>
        </div>
      </template>
      <template #cell-no_hp="{ value }">
        <span :class="value ? 'tabular-nums' : 'text-ink-mute'">{{ value || '-' }}</span>
      </template>
      <template #cell-alamat="{ value }">
        <span class="line-clamp-1 max-w-xs" :class="value ? 'text-ink-soft' : 'text-ink-mute'" :title="value">
          {{ value || '-' }}
        </span>
      </template>
      <template #cell-no_identitas="{ value }">
        <span :class="value ? 'tabular-nums' : 'text-ink-mute'">{{ value || '-' }}</span>
      </template>
    </BaseTable>

    <Dialog
      :show="showForm"
      title="Tambah pelanggan"
      description="Hanya nama yang wajib diisi."
      @close="showForm = false"
    >
      <form class="space-y-4" @submit.prevent="saveForm">
        <div>
          <label for="p-nama" class="field-label">Nama lengkap</label>
          <input id="p-nama" v-model="form.nama" class="field-input" autocomplete="off" />
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label for="p-hp" class="field-label">Nomor HP</label>
            <input id="p-hp" v-model="form.no_hp" inputmode="tel" placeholder="08xx" class="field-input" />
          </div>
          <div>
            <label for="p-id" class="field-label">Nomor KTP atau SIM</label>
            <input id="p-id" v-model="form.no_identitas" class="field-input" />
          </div>
        </div>
        <div>
          <label for="p-alamat" class="field-label">Alamat</label>
          <textarea id="p-alamat" v-model="form.alamat" rows="2" class="field-input"></textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <BaseButton variant="secondary" @click="showForm = false">Batal</BaseButton>
          <BaseButton type="submit" :loading="saving">Simpan pelanggan</BaseButton>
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
import { onMounted, ref } from 'vue'
import BaseButton from '@/components/Button/BaseButton.vue'
import BaseTable, { type TableColumn } from '@/components/Table/BaseTable.vue'
import Dialog from '@/components/Modal/Dialog.vue'
import Notification from '@/components/Modal/Notification.vue'
import { useClientPagination } from '@/composables/useClientPagination'
import { useNotification } from '@/composables/useNotification'
import { createPelanggan, getPelanggan } from '@/service/hazza'

const pelanggan = ref<any[]>([])
const loading = ref(false)
const saving = ref(false)
const search = ref('')
const columns: TableColumn[] = [
  { key: 'nama', label: 'Nama' },
  { key: 'no_hp', label: 'Nomor HP' },
  { key: 'alamat', label: 'Alamat' },
  { key: 'no_identitas', label: 'KTP/SIM' },
]
const { pagination, paginatedData: paginatedPelanggan, setPage } = useClientPagination(pelanggan)
const showForm = ref(false)
const emptyForm = () => ({ nama: '', no_hp: '', alamat: '', no_identitas: '' })
const form = ref(emptyForm())

const { showNotification, notificationType, notificationMessage, displayNotification, hideNotification } =
  useNotification()

const initials = (nama = '') =>
  nama
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('')

const openAdd = () => {
  form.value = emptyForm()
  showForm.value = true
}

const fetchPelanggan = async (query = search.value) => {
  search.value = query
  loading.value = true
  try {
    const res = await getPelanggan({ search: query || undefined })
    pelanggan.value = res.data || []
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data pelanggan gagal dimuat', 'error')
  } finally {
    loading.value = false
  }
}

const saveForm = async () => {
  if (!form.value.nama) {
    displayNotification('Isi nama pelanggan terlebih dulu', 'error')
    return
  }

  saving.value = true
  try {
    await createPelanggan(form.value)
    showForm.value = false
    form.value = emptyForm()
    await fetchPelanggan()
    displayNotification('Pelanggan disimpan', 'success')
  } catch (e: any) {
    displayNotification(e.response?.data?.message || 'Data pelanggan gagal disimpan', 'error')
  } finally {
    saving.value = false
  }
}

onMounted(fetchPelanggan)
</script>
