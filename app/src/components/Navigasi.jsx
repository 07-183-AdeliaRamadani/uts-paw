import { NavLink } from 'react-router-dom'

export default function Navigasi() {
  return (
    <nav id="navigasi-utama" aria-label="Navigasi utama">
      <NavLink to="/" end>Beranda</NavLink>
      <NavLink to="/koleksi">Koleksi</NavLink>
      <NavLink to="/tambah">Tambah Inventaris</NavLink>
      <NavLink to="/statistik">Statistik</NavLink>
      <NavLink to="/tentang">Tentang</NavLink>
      <NavLink to="/ringkas">Ringkas AI</NavLink>
    </nav>
  )
}
