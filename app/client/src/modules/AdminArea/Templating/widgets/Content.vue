<template>
  <main class="flex-1 overflow-y-auto">
    <div class="mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-9">
      <div class="mb-7">
        <h1 class="font-display text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-3xl">
          {{ activePage?.title }}
        </h1>
        <p class="mt-1 text-ink-mute">{{ activePage?.description }}</p>
      </div>

      <Transition name="page" mode="out-in">
        <component :is="activePage?.component" :key="activePage?.id" />
      </Transition>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { pages } from '@/modules/AdminArea/Templating/ts/page'

const props = defineProps<{ currentPage: string }>()

const activePage = computed(() => pages.find((p) => p.id === props.currentPage) || pages[0])
</script>
