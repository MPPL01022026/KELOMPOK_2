<template>
  <div class="flex h-full w-full flex-col items-center justify-center" role="status">
    <div class="h-8 w-8 animate-spin rounded-full border-[3px] border-line border-t-ink"></div>
    <span v-if="label" class="mt-3 text-sm text-ink-mute">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label?: string
}>()
</script>
