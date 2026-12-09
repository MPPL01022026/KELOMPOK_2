<script setup lang="ts">
defineProps<{
  showConfirmDialog: boolean
  confirmTitle: string
  confirmMessage: string
}>()
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="showConfirmDialog"
        class="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <div
          class="dialog-card w-full rounded-t-2xl bg-white shadow-[0_24px_60px_-20px_rgb(23_32_58/0.45)] sm:max-w-sm sm:rounded-2xl"
        >
          <div class="px-6 pb-5 pt-6">
            <h2 id="confirm-title" class="font-display text-lg font-semibold">
              {{ confirmTitle }}
            </h2>
            <p class="mt-1.5 text-sm text-ink-soft" v-html="confirmMessage"></p>
          </div>
          <div class="flex justify-end gap-2 border-t border-line px-6 py-4">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
