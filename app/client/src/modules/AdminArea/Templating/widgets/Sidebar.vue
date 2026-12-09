<template>
  <aside
    :class="[
      'z-40 flex shrink-0 flex-col border-r border-line bg-white transition-[width,transform] duration-200',
      isMobile ? 'fixed inset-y-0 left-0 w-64' : 'relative',
      isMobile && !isOpen ? '-translate-x-full' : 'translate-x-0',
      !isMobile && (isOpen ? 'w-60' : 'w-[72px]'),
    ]"
    aria-label="Navigasi admin"
  >
    <div class="flex h-16 items-center px-5">
      <BrandMark :compact="!isOpen && !isMobile" />
    </div>

    <nav class="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
      <button
        v-for="item in pages"
        :key="item.id"
        type="button"
        :title="!isOpen ? item.label : undefined"
        :aria-current="currentPage === item.id ? 'page' : undefined"
        :class="[
          'relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
          currentPage === item.id
            ? 'bg-ink font-medium text-white'
            : 'text-ink-soft hover:bg-chalk hover:text-ink',
          !isOpen && !isMobile ? 'justify-center' : '',
        ]"
        @click="emit('navigate', item.id)"
      >
        <component :is="icons[item.icon] || LayoutGrid" class="h-[18px] w-[18px] shrink-0" :stroke-width="1.8" />
        <span v-if="isOpen || isMobile" class="truncate">{{ item.label }}</span>
        <span
          v-if="currentPage === item.id && (isOpen || isMobile)"
          class="ml-auto h-1.5 w-1.5 rounded-full bg-signal"
          aria-hidden="true"
        ></span>
      </button>
    </nav>

    <div class="border-t border-line p-3">
      <RouterLink
        to="/"
        :title="!isOpen ? 'Lihat situs publik' : undefined"
        :class="[
          'flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-mute hover:bg-chalk hover:text-ink',
          !isOpen && !isMobile ? 'justify-center' : '',
        ]"
      >
        <ExternalLink class="h-4 w-4 shrink-0" :stroke-width="1.8" />
        <span v-if="isOpen || isMobile">Lihat situs publik</span>
      </RouterLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { RouterLink } from 'vue-router'
import { Bike, ClipboardList, ExternalLink, History, LayoutGrid, Undo2, Users } from 'lucide-vue-next'
import BrandMark from '@/components/BrandMark.vue'
import { pages } from '@/modules/AdminArea/Templating/ts/page'

defineProps<{
  isOpen: boolean
  currentPage: string
  isMobile: boolean
}>()

const emit = defineEmits<{
  toggle: []
  navigate: [page: string]
}>()

const icons: Record<string, Component> = {
  dashboard: LayoutGrid,
  sepeda: Bike,
  pelanggan: Users,
  penyewaan: ClipboardList,
  pengembalian: Undo2,
  riwayat: History,
}
</script>
