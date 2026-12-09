<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value?: string | null }>()

const tone = computed(() => {
  switch (props.value) {
    case 'Tersedia':
    case 'Baik':
    case 'Selesai':
      return 'bg-ok-bg text-ok'
    case 'Disewa':
    case 'Berjalan':
      return 'bg-ride-bg text-ride'
    case 'Perlu Perawatan':
      return 'bg-warn-bg text-warn'
    case 'Tidak Tersedia':
    case 'Rusak':
      return 'bg-stop-bg text-stop'
    default:
      return 'bg-chalk text-ink-mute'
  }
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium',
      tone,
    ]"
  >
    <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true"></span>
    {{ value || '-' }}
  </span>
</template>
