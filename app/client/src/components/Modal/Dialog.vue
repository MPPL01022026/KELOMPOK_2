<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

const props = defineProps<{
  show: boolean
  title: string
  description?: string
  width?: string
}>()

const emit = defineEmits<{ close: [] }>()

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.show,
  (open) => {
    if (open) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  },
)

onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        @click.self="emit('close')"
      >
        <div
          :class="[
            'dialog-card w-full rounded-t-2xl bg-white shadow-[0_24px_60px_-20px_rgb(23_32_58/0.45)] sm:rounded-2xl',
            width || 'sm:max-w-md',
          ]"
        >
          <header class="flex items-start justify-between gap-4 px-6 pt-5">
            <div>
              <h2 class="font-display text-lg font-semibold">{{ title }}</h2>
              <p v-if="description" class="mt-0.5 text-sm text-ink-mute">{{ description }}</p>
            </div>
            <button
              type="button"
              class="-mr-2 rounded-md p-1.5 text-ink-mute hover:bg-chalk hover:text-ink"
              aria-label="Tutup"
              @click="emit('close')"
            >
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
                />
              </svg>
            </button>
          </header>
          <div class="px-6 pb-6 pt-4">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
