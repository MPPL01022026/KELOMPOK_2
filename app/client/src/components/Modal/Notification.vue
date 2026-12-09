<script setup lang="ts">
const props = defineProps<{
  showNotification: boolean
  notificationType: 'success' | 'error' | 'warning'
  notificationMessage?: string | number
  notificationMessageHtml?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const tone = {
  success: { bar: 'bg-ok', icon: 'text-ok', path: 'M5 13l4 4L19 7' },
  error: { bar: 'bg-stop', icon: 'text-stop', path: 'M6 18L18 6M6 6l12 12' },
  warning: { bar: 'bg-warn', icon: 'text-warn', path: 'M12 8v5m0 3.5h.01' },
}
</script>

<template>
  <Teleport to="body">
    <div
      class="pointer-events-none fixed inset-x-0 top-4 z-[60] flex justify-center px-4 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto"
      aria-live="polite"
    >
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <div
          v-if="props.showNotification"
          role="status"
          class="pointer-events-auto flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-xl bg-ink py-3 pl-3 pr-2 text-white shadow-[0_16px_40px_-12px_rgb(23_32_58/0.5)]"
        >
          <span :class="['mt-0.5 h-8 w-1 shrink-0 rounded-full', tone[notificationType].bar]"></span>
          <svg
            :class="['mt-1 h-4 w-4 shrink-0', tone[notificationType].icon]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path :d="tone[notificationType].path" />
          </svg>
          <p v-if="notificationMessage" class="flex-1 pt-0.5 text-sm leading-snug">
            {{ notificationMessage }}
          </p>
          <p
            v-else-if="notificationMessageHtml"
            class="flex-1 pt-0.5 text-sm leading-snug"
            v-html="notificationMessageHtml"
          ></p>
          <button
            type="button"
            class="rounded-md p-1 text-white/50 hover:bg-white/10 hover:text-white"
            aria-label="Tutup notifikasi"
            @click="emit('close')"
          >
            <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
              />
            </svg>
          </button>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>
