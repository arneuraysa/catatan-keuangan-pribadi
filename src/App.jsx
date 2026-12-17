import { useEffect, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'catatan-keuangan-transactions'

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [form, setForm] = useState({
    description: '',
    type: 'Pemasukan',
    category: '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
  })

  // Simpan transaksi ke localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  // Menghitung total pemasukan
  const totalIncome = transactions
    .filter((item) => item.type === 'Pemasukan')
    .reduce((total, item) => total + item.amount, 0)

  // Menghitung total pengeluaran
  const totalExpense = transactions
    .filter((item) => item.type === 'Pengeluaran')
    .reduce((total, item) => total + item.amount, 0)

  // Menghitung saldo
  const balance = totalIncome - totalExpense

  // Mengubah nilai input biasa
  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Mengubah nominal menjadi format ribuan
  const handleAmountChange = (event) => {
    const value = event.target.value.replace(/\D/g, '')

    setForm((previous) => ({
      ...previous,
      amount: value,
    }))
  }

  // Menambahkan transaksi
  const handleSubmit = (event) => {
    event.preventDefault()

    const amount = Number(form.amount)

    if (
      !form.description.trim() ||
      !form.category.trim() ||
      !form.date ||
      !Number.isSafeInteger(amount) ||
      amount <= 0
    ) {
      alert('Lengkapi seluruh data dengan nominal yang valid.')
      return
    }

    const newTransaction = {
      id: Date.now(),
      description: form.description.trim(),
      type: form.type,
      category: form.category.trim(),
      amount,
      date: form.date,
    }

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ])

    setForm({
      description: '',
      type: 'Pemasukan',
      category: '',
      amount: '',
      date: new Date().toISOString().slice(0, 10),
    })
  }

  return (
    <main className="app">

      {/* HEADER */}
      <header className="header">
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Catatan Keuangan</h1>
          <p>Kelola keuanganmu dengan lebih teratur.</p>
        </div>
      </header>

      {/* SALDO */}
      <section className="balance-card">
        <p>Total Saldo</p>
        <h2>{formatRupiah(balance)}</h2>
        <span>Ringkasan keuangan pribadimu</span>
      </section>

      {/* RINGKASAN */}
      <section className="summary">

        <article className="summary-card income">
          <p>Total Pemasukan</p>
          <h3>{formatRupiah(totalIncome)}</h3>
        </article>

        <article className="summary-card expense">
          <p>Total Pengeluaran</p>
          <h3>{formatRupiah(totalExpense)}</h3>
        </article>

      </section>

      {/* FORM TRANSAKSI */}
      <section className="form-card">
        <h2>Tambah Transaksi</h2>

        <form onSubmit={handleSubmit}>

          <label>
            Deskripsi
            <input
              type="text"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Contoh: Gaji bulanan"
              required
            />
          </label>

          <label>
            Jenis Transaksi
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="Pemasukan">Pemasukan</option>
              <option value="Pengeluaran">Pengeluaran</option>
            </select>
          </label>

          <label>
            Kategori
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Contoh: Gaji, Makanan"
              required
            />
          </label>

          <label>
            Nominal (Rp)
            <input
              type="text"
              name="amount"
              inputMode="numeric"
              value={
                form.amount
                  ? new Intl.NumberFormat('id-ID').format(
                      Number(form.amount)
                    )
                  : ''
              }
              onChange={handleAmountChange}
              placeholder="Contoh: 10.000.000"
              required
            />
          </label>

          <label>
            Tanggal
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">
            Simpan Transaksi
          </button>

        </form>
      </section>

      {/* RIWAYAT TRANSAKSI */}
      <section className="history-card">
        <h2>Transaksi Terbaru</h2>

        {transactions.length === 0 ? (
          <p className="empty">
            Belum ada transaksi. Tambahkan transaksi pertamamu.
          </p>
        ) : (
          <ul>
            {transactions.slice(0, 5).map((item) => (
              <li key={item.id}>

                <div>
                  <strong>{item.description}</strong>
                  <small>
                    {item.category} • {item.date}
                  </small>
                </div>

                <span
                  className={
                    item.type === 'Pemasukan'
                      ? 'positive'
                      : 'negative'
                  }
                >
                  {item.type === 'Pemasukan' ? '+' : '-'}
                  {formatRupiah(item.amount)}
                </span>

              </li>
            ))}
          </ul>
        )}
      </section>

    </main>
  )
}

export default App
