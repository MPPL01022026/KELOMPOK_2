<template>
  <div class="animate-pulse divide-y divide-line" aria-busy="true" aria-label="Memuat data">
    <div class="flex gap-6 bg-chalk/60 px-5 py-3">
      <div v-for="n in columns" :key="n" class="h-3 flex-1 rounded bg-line"></div>
    </div>
    <div v-for="i in rows" :key="i" class="flex gap-6 px-5 py-4">
      <div
        v-for="j in columns"
        :key="j"
        class="h-3.5 flex-1 rounded bg-chalk"
        :style="{ maxWidth: j === 1 ? '2rem' : undefined }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ columns: number; rows: number }>()
</script>
