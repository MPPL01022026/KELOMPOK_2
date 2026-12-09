import DashboardPage from '@/modules/AdminArea/Dashboard/Dasgboard.vue'
import SepedaPage from '@/modules/AdminArea/Sepeda/Sepeda.vue'
import PelangganPage from '@/modules/AdminArea/Pelanggan/Pelanggan.vue'
import PenyewaanPage from '@/modules/AdminArea/Penyewaan/Penyewaan.vue'
import PengembalianPage from '@/modules/AdminArea/Pengembalian/Pengembalian.vue'
import RiwayatPage from '@/modules/AdminArea/Riwayat/Riwayat.vue'

export const pages = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Armada hari ini',
    description: 'Posisi dan kondisi setiap sepeda saat ini.',
    icon: 'dashboard',
    component: DashboardPage,
  },
  {
    id: 'sepeda',
    label: 'Sepeda',
    title: 'Sepeda',
    description: 'Tambah sepeda baru, ubah data, dan atur status atau kondisinya.',
    icon: 'sepeda',
    component: SepedaPage,
  },
  {
    id: 'pelanggan',
    label: 'Pelanggan',
    title: 'Pelanggan',
    description: 'Data penyewa yang pernah dicatat di toko.',
    icon: 'pelanggan',
    component: PelangganPage,
  },
  {
    id: 'penyewaan',
    label: 'Penyewaan',
    title: 'Penyewaan',
    description: 'Catat sewa baru dan pantau sepeda yang sedang dipakai.',
    icon: 'penyewaan',
    component: PenyewaanPage,
  },
  {
    id: 'pengembalian',
    label: 'Pengembalian',
    title: 'Pengembalian',
    description: 'Terima sepeda kembali dan catat kondisinya.',
    icon: 'pengembalian',
    component: PengembalianPage,
  },
  {
    id: 'riwayat',
    label: 'Riwayat',
    title: 'Riwayat transaksi',
    description: 'Semua penyewaan, termasuk yang sudah selesai.',
    icon: 'riwayat',
    component: RiwayatPage,
  },
]
