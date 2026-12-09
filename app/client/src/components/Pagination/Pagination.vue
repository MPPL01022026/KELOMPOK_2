<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    currentPage: number
    totalPages: number
    pages: number[]
    totalColumns?: number
    totalRow?: number
    perPage?: number
  }>(),
  {
    totalRow: 0,
    perPage: 10,
  },
)

defineEmits<{
  'prev-page': []
  'next-page': []
  'page-now': [page: number]
}>()

const range = computed(() => {
  const start = (props.currentPage - 1) * props.perPage + 1
  const end = Math.min(props.currentPage * props.perPage, props.totalRow)
  return { start, end }
})

// Tampilkan maksimal 5 nomor halaman di sekitar halaman aktif
const visiblePages = computed(() => {
  if (props.pages.length <= 5) return props.pages
  const start = Math.min(Math.max(props.currentPage - 2, 1), props.totalPages - 4)
  return props.pages.slice(start - 1, start + 4)
})

const btn =
  'inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40'
</script>

<template>
  <div class="flex flex-col items-center justify-between gap-3 border-t border-line px-5 py-3 sm:flex-row">
    <p class="text-sm text-ink-mute tabular-nums">
      {{ range.start }}–{{ range.end }} dari {{ totalRow }} data
    </p>
    <nav class="flex items-center gap-1" aria-label="Halaman">
      <button
        type="button"
        :class="[btn, 'text-ink-soft hover:bg-chalk']"
        :disabled="currentPage === 1"
        aria-label="Halaman sebelumnya"
        @click="$emit('prev-page')"
      >
        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.83 10l3.94 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clip-rule="evenodd" />
        </svg>
      </button>
      <button
        v-for="page in visiblePages"
        :key="page"
        type="button"
        :class="[
          btn,
          'tabular-nums',
          currentPage === page ? 'bg-ink font-medium text-white' : 'text-ink-soft hover:bg-chalk',
        ]"
        :aria-current="currentPage === page ? 'page' : undefined"
        @click="$emit('page-now', page)"
      >
        {{ page }}
      </button>
      <button
        type="button"
        :class="[btn, 'text-ink-soft hover:bg-chalk']"
        :disabled="currentPage === totalPages"
        aria-label="Halaman berikutnya"
        @click="$emit('next-page')"
      >
        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.17 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
        </svg>
      </button>
    </nav>
  </div>
</template>
