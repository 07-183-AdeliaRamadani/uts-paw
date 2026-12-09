import { useRef, useState } from 'react'

const API = import.meta.env.VITE_AI_API_URL || 'http://localhost:8001'

export default function Ringkas() {
  const [teks, setTeks] = useState('')
  const [hasil, setHasil] = useState(null)
  const [memuat, setMemuat] = useState(false)
  const [galat, setGalat] = useState('')
  const controller = useRef(null)

  async function ringkas(event) {
    event.preventDefault()
    setGalat('')
    setHasil(null)
    controller.current = new AbortController()
    setMemuat(true)
    try {
      const response = await fetch(`${API}/ringkas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teks }),
        signal: controller.current.signal,
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.detail || `HTTP ${response.status}`)
      setHasil(data)
    } catch (error) {
      if (error.name !== 'AbortError') setGalat(error.message)
    } finally {
      setMemuat(false)
      controller.current = null
    }
  }

  return (
    <section>
      <h1>Ringkas Deskripsi Inventaris</h1>
      <p>Masukkan deskripsi atau pengumuman minimal 50 karakter.</p>
      <form onSubmit={ringkas}>
        <label htmlFor="teks-ringkas">Teks</label>
        <textarea id="teks-ringkas" rows="8" minLength="50" maxLength="4300" value={teks} onChange={(event) => setTeks(event.target.value)} />
        <p>{teks.length}/4300 karakter</p>
        <button type="submit" disabled={memuat || teks.length < 50}>{memuat ? 'Sedang meringkas...' : 'Ringkas'}</button>{' '}
        {memuat && <button type="button" onClick={() => controller.current?.abort()}>Batal</button>}
      </form>
      {galat && <p role="alert">Gagal meringkas: {galat}</p>}
      {hasil && (
        <section aria-label="Hasil ringkasan">
          <p><strong>Dibuat AI</strong> - hasil ini masih bisa diedit.</p>
          <label htmlFor="kategori-ai">Kategori</label>
          <input id="kategori-ai" value={hasil.kategori} onChange={(event) => setHasil({ ...hasil, kategori: event.target.value })} />
          <label htmlFor="poin-ai">Poin ringkasan</label>
          <textarea id="poin-ai" rows="5" value={hasil.poin.join('\n')} onChange={(event) => setHasil({ ...hasil, poin: event.target.value.split('\n') })} />
        </section>
      )}
    </section>
  )
}
