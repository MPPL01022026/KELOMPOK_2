<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'secondary' | 'warning' | 'danger' | 'accent'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    fullWidth?: boolean
    disabled?: boolean
    loading?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    disabled: false,
    loading: false,
    type: 'button',
  },
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const buttonClasses = computed(() => {
  const variants: Record<Variant, string> = {
    primary: 'bg-ink text-white hover:bg-[#232e50]',
    accent: 'bg-signal text-ink hover:bg-signal-deep',
    secondary: 'bg-white text-ink border border-line hover:border-[#c3c9d3] hover:bg-chalk',
    warning: 'bg-warn text-white hover:brightness-95',
    danger: 'bg-stop text-white hover:brightness-95',
  }

  const sizes: Record<Size, string> = {
    sm: 'h-9 px-3.5 text-sm gap-1.5',
    md: 'h-10 px-4 text-sm gap-2',
    lg: 'h-12 px-6 text-base gap-2.5',
  }

  return [
    'inline-flex items-center justify-center whitespace-nowrap rounded-lg font-medium',
    'transition-colors duration-150 active:translate-y-px',
    'disabled:cursor-not-allowed disabled:opacity-50',
    variants[props.variant],
    sizes[props.size],
    props.fullWidth ? 'w-full' : '',
    props.loading ? 'cursor-wait' : '',
  ].join(' ')
})

function handleClick(event: MouseEvent) {
  if (props.disabled || props.loading) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button :class="buttonClasses" :type="type" :disabled="disabled || loading" @click="handleClick">
    <svg
      v-if="loading"
      class="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <slot name="icon-left" />
    <span><slot></slot></span>
    <slot name="icon-right" />
  </button>
</template>
