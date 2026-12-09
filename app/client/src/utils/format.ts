export const formatDateTime = (value?: string | null) =>
  value
    ? new Date(value).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
    : '-'

export const formatTime = (value?: string | Date | null) =>
  value ? new Date(value).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '-'

export const formatRupiah = (value?: number | null) =>
  `Rp${Number(value || 0).toLocaleString('id-ID')}`

/** Sisa waktu sewa relatif terhadap `now`. */
export const sisaWaktu = (batas?: string | null, now: number = Date.now()) => {
  if (!batas) return { label: '-', late: false, soon: false }
  const diff = new Date(batas).getTime() - now
  const abs = Math.abs(diff)
  const jam = Math.floor(abs / 3_600_000)
  const menit = Math.floor((abs % 3_600_000) / 60_000)
  const teks = jam > 0 ? `${jam} j ${menit} m` : `${menit} m`
  if (diff < 0) return { label: `Terlambat ${teks}`, late: true, soon: false }
  return { label: `Sisa ${teks}`, late: false, soon: diff < 30 * 60_000 }
}
