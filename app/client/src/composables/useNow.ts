import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Waktu sekarang yang diperbarui berkala, untuk hitung mundur sewa. */
export function useNow(intervalMs = 30_000) {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval> | null = null

  onMounted(() => {
    timer = setInterval(() => (now.value = Date.now()), intervalMs)
  })
  onBeforeUnmount(() => {
    if (timer) clearInterval(timer)
  })

  return now
}
