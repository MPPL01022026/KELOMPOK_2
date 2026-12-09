<template>
  <header class="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-white/80 px-4 backdrop-blur sm:px-6">
    <button
      type="button"
      class="rounded-lg p-2 text-ink-soft hover:bg-chalk hover:text-ink"
      :aria-label="sidebarOpen ? 'Tutup menu' : 'Buka menu'"
      @click="$emit('toggleSidebar')"
    >
      <PanelLeft class="h-5 w-5" :stroke-width="1.8" />
    </button>

    <p class="hidden text-sm text-ink-mute sm:block">{{ today }}</p>

    <div class="ml-auto flex items-center gap-2">
      <div class="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-3">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-full bg-chalk text-sm font-semibold text-ink"
          aria-hidden="true"
        >
          {{ adminInitial }}
        </span>
        <span class="hidden text-sm font-medium sm:block">{{ adminName }}</span>
      </div>
      <BaseButton variant="secondary" size="sm" @click="showLogoutConfirmation = true">
        Keluar
      </BaseButton>
    </div>

    <Confirmation
      :show-confirm-dialog="showLogoutConfirmation"
      confirm-title="Keluar dari akun?"
      confirm-message="Anda perlu masuk lagi untuk mengelola penyewaan."
    >
      <BaseButton variant="secondary" size="sm" @click="showLogoutConfirmation = false">Batal</BaseButton>
      <BaseButton variant="danger" size="sm" @click="logout">Keluar</BaseButton>
    </Confirmation>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { PanelLeft } from 'lucide-vue-next'
import BaseButton from '@/components/Button/BaseButton.vue'
import Confirmation from '@/components/Modal/Confirmation.vue'

defineProps<{
  sidebarOpen: boolean
  currentPage: string
}>()

defineEmits<{
  toggleSidebar: []
}>()

const router = useRouter()
const showLogoutConfirmation = ref(false)

const today = new Date().toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const adminName = computed(() => {
  const raw = localStorage.getItem('user')
  if (!raw) return 'Admin'
  try {
    return JSON.parse(raw).name || 'Admin'
  } catch {
    return 'Admin'
  }
})

const adminInitial = computed(() => adminName.value.charAt(0).toUpperCase())

const logout = () => {
  showLogoutConfirmation.value = false
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  router.push('/login')
}
</script>
