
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

  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('Semua')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const totalIncome = transactions
    .filter((item) => item.type === 'Pemasukan')
    .reduce((total, item) => total + item.amount, 0)

  const totalExpense = transactions
    .filter((item) => item.type === 'Pengeluaran')
    .reduce((total, item) => total + item.amount, 0)

  const balance = totalIncome - totalExpense

  // Mengelompokkan pengeluaran berdasarkan kategori
  const expenseByCategory = Object.values(
    transactions
      .filter((item) => item.type === 'Pengeluaran')
      .reduce((result, item) => {
        const category = item.category.trim()

        if (!result[category]) {
          result[category] = {
            category,
            total: 0,
          }
        }

        result[category].total += item.amount
        return result
      }, {})
  ).sort((a, b) => b.total - a.total)

  const highestExpenseCategory = expenseByCategory[0]

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleAmountChange = (event) => {
    const value = event.target.value.replace(/\D/g, '')

    setForm((previous) => ({
      ...previous,
      amount: value,
    }))
  }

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

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Apakah kamu yakin ingin menghapus transaksi ini?'
    )

    if (!confirmed) return

    setTransactions((previous) =>
      previous.filter((item) => item.id !== id)
    )
  }

  const filteredTransactions = transactions.filter((item) => {
    const keyword = search.toLowerCase()

    const matchesSearch =
      item.description.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword)

    const matchesType =
      filterType === 'Semua' || item.type === filterType

    return matchesSearch && matchesType
  })

  return (
    <main className="app">
      <header className="header">
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Catatan Keuangan</h1>
          <p>Kelola keuanganmu dengan lebih teratur.</p>
        </div>
      </header>

      <section className="balance-card">
        <p>Total Saldo</p>
        <h2>{formatRupiah(balance)}</h2>
        <span>Ringkasan keuangan pribadimu</span>
      </section>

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

      {/* ANALISIS PENGELUARAN */}
      <section className="analytics-card">
        <div className="analytics-header">
          <div>
            <p className="eyebrow">FINANCIAL INSIGHT</p>
            <h2>Analisis Pengeluaran</h2>
          </div>
          <span className="analytics-total">
            {formatRupiah(totalExpense)}
          </span>
        </div>

        {expenseByCategory.length === 0 ? (
          <p className="empty">
            Belum ada data pengeluaran untuk dianalisis.
          </p>
        ) : (
          <>
            {highestExpenseCategory && (
              <div className="highest-category">
                <span>Kategori pengeluaran terbesar</span>
                <strong>{highestExpenseCategory.category}</strong>
                <b>{formatRupiah(highestExpenseCategory.total)}</b>
              </div>
            )}

            <div className="category-analysis">
              {expenseByCategory.map((item) => {
                const percentage =
                  totalExpense > 0
                    ? (item.total / totalExpense) * 100
                    : 0

                return (
                  <div className="category-item" key={item.category}>
                    <div className="category-heading">
                      <strong>{item.category}</strong>
                      <span>{percentage.toFixed(1)}%</span>
                    </div>

                    <div className="category-track">
                      <div
                        className="category-progress"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <small>{formatRupiah(item.total)}</small>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </section>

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

          <button type="submit">Simpan Transaksi</button>
        </form>
      </section>

      <section className="history-card">
        <h2>Riwayat Transaksi</h2>

        <input
          type="search"
          className="search-input"
          placeholder="Cari deskripsi atau kategori..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="filter-buttons">
          {['Semua', 'Pemasukan', 'Pengeluaran'].map((type) => (
            <button
              key={type}
              type="button"
              className={
                filterType === type
                  ? 'filter-button active'
                  : 'filter-button'
              }
              onClick={() => setFilterType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {filteredTransactions.length === 0 ? (
          <p className="empty">
            {transactions.length === 0
              ? 'Belum ada transaksi. Tambahkan transaksi pertamamu.'
              : 'Transaksi tidak ditemukan.'}
          </p>
        ) : (
          <ul className="transaction-list">
            {filteredTransactions.map((item) => (
              <li key={item.id}>
                <div className="transaction-info">
                  <strong>{item.description}</strong>
                  <small>
                    {item.category} • {item.date}
                  </small>
                </div>

                <div className="transaction-actions">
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

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Hapus ${item.description}`}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="transaction-count">
          Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
        </p>
      </section>
    </main>
  )
}

export default App
