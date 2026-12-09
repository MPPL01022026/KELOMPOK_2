<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean; inverse?: boolean }>(), {
  compact: false,
  inverse: false,
})
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <span
      class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-signal text-ink"
      aria-hidden="true"
    >
      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        <path d="M12 3.5v6.9M12 13.6v6.9M3.5 12h6.9M13.6 12h6.9" stroke-width="1.4" />
      </svg>
    </span>
    <span
      v-if="!compact"
      :class="[
        'font-display text-lg font-bold leading-none tracking-tight',
        inverse ? 'text-white' : 'text-ink',
      ]"
    >
      hazza<span :class="inverse ? 'text-white/55' : 'text-ink-mute'" class="font-medium">bike</span>
    </span>
  </span>
</template>
