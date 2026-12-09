<template>
  <div class="flex h-screen overflow-hidden bg-chalk">
    <!-- Latar gelap untuk sidebar di layar kecil -->
    <Transition
      enter-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="sidebarOpen && isMobile"
        class="fixed inset-0 z-30 bg-ink/40 lg:hidden"
        aria-hidden="true"
        @click="sidebarOpen = false"
      ></div>
    </Transition>

    <Sidebar
      :isOpen="sidebarOpen"
      :currentPage="currentPage"
      :isMobile="isMobile"
      @toggle="toggleSidebar"
      @navigate="handleNavigation"
    />

    <div class="flex min-w-0 flex-1 flex-col overflow-hidden">
      <Navbar :sidebarOpen="sidebarOpen" :currentPage="currentPage" @toggleSidebar="toggleSidebar" />
      <Content :currentPage="currentPage" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Navbar from '@/modules/AdminArea/Templating/widgets/Navbar.vue'
import Sidebar from '@/modules/AdminArea/Templating/widgets/Sidebar.vue'
import Content from '@/modules/AdminArea/Templating/widgets/Content.vue'

const STORAGE_KEY = 'hazza-admin-page'

const readSavedPage = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) || 'dashboard'
  } catch {
    return 'dashboard'
  }
}

const mq = window.matchMedia('(max-width: 1023px)')
const isMobile = ref(mq.matches)
const sidebarOpen = ref(!mq.matches)
const currentPage = ref(readSavedPage())

const onMediaChange = (e: MediaQueryListEvent) => {
  isMobile.value = e.matches
  sidebarOpen.value = !e.matches
}

onMounted(() => mq.addEventListener('change', onMediaChange))
onBeforeUnmount(() => mq.removeEventListener('change', onMediaChange))

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const handleNavigation = (page: string) => {
  currentPage.value = page
  try {
    sessionStorage.setItem(STORAGE_KEY, page)
  } catch {
    /* penyimpanan tidak tersedia, abaikan */
  }
  if (isMobile.value) sidebarOpen.value = false
}
</script>
