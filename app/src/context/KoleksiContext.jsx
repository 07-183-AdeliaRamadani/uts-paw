import { createContext, useEffect, useState } from 'react'

export const KoleksiContext = createContext(null)

export function KoleksiProvider({ children }) {
  const [koleksi, setKoleksi] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const api = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  useEffect(() => {
    let aktif = true
    async function ambilKoleksiAwal() {
      try {
        const response = await fetch(`${api}/inventaris`)
        if (!response.ok) throw new Error('Data koleksi gagal dimuat')
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error('Format data koleksi tidak valid')
        if (aktif) setKoleksi(data)
      } catch (err) {
        if (aktif) setError(err.message)
      } finally {
        if (aktif) setLoading(false)
      }
    }
    ambilKoleksiAwal()
    return () => { aktif = false }
  }, [api])

  async function tambahKoleksi(item) {
    const response = await fetch(`${api}/inventaris`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.detail || 'Data gagal disimpan')
    setKoleksi((sebelumnya) => [...sebelumnya, data])
    return data
  }

  async function hapusKoleksi(id) {
    const response = await fetch(`${api}/inventaris/${id}`, { method: 'DELETE' })
    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.detail || 'Data gagal dihapus')
    }
    setKoleksi((sebelumnya) => sebelumnya.filter((item) => String(item.id) !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ koleksi, loading, error, tambahKoleksi, hapusKoleksi }}>
      {children}
    </KoleksiContext.Provider>
  )
}
