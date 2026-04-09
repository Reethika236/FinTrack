import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { formatCurrency, formatDate, exportToCSV } from '../utils/helpers'


const emptyForm = { date: '', category: '', amount: '', type: 'expense' }

export default function TransactionTable() {
  const {
    filteredTransactions, transactions,
    role, searchQuery, setSearchQuery,
    filterType, setFilterType,
    sortConfig, setSortConfig,
    addTransaction, editTransaction, deleteTransaction,
  } = useApp()

  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId]  = useState(null)
  const [form, setForm] = useState(emptyForm)

  const isAdmin = role === 'admin'

  const handleSort = (field) => {
    setSortConfig(prev => ({
      field,
      order: prev.field === field && prev.order === 'desc' ? 'asc' : 'desc'
    }))
  }

  const openAdd = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowModal(true)
  }


  const openEdit = (txn) => {
    setForm({ date: txn.date, category: txn.category, amount: txn.amount, type: txn.type })
    setEditingId(txn.id)
    setShowModal(true)
  }


  const handleSave = () => {
    if (!form.date || !form.category || !form.amount) return
    const payload = { ...form, amount: Number(form.amount) }
    editingId ? editTransaction(editingId, payload) : addTransaction(payload)
    setShowModal(false)
  }

  const sortArrow = (field) => {
    if (sortConfig.field !== field) return ' ↕'
    return sortConfig.order === 'asc' ? ' ↑' : ' ↓'
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">

        <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
          <h6 className="mb-0 me-auto fw-semibold">Transactions</h6>


          <input
            className="form-control form-control-sm"
            style={{ width: 180 }}
            placeholder="Search category / amount..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />


          <select
            className="form-select form-select-sm"
            style={{ width: 130 }}
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>


          <button
            className="btn btn-sm btn-outline-secondary btn-export"
            onClick={() => exportToCSV(filteredTransactions)}
          >
            ⬇ Export CSV
          </button>

  
          {isAdmin && (
            <button className="btn btn-sm btn-primary" onClick={openAdd}>
              + Add
            </button>
          )}
        </div>


        {filteredTransactions.length === 0 ? (
  
          <div className="text-center py-5 text-muted">
            <div style={{ fontSize: 40 }}>📭</div>
            <p className="mt-2">No transactions found</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover txn-table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th
                    style={{ cursor: 'pointer', fontSize: 13 }}
                    onClick={() => handleSort('date')}
                  >
                    Date{sortArrow('date')}
                  </th>
                  <th style={{ fontSize: 13 }}>Category</th>
                  <th style={{ fontSize: 13 }}>Type</th>
                  <th
                    style={{ cursor: 'pointer', fontSize: 13 }}
                    onClick={() => handleSort('amount')}
                  >
                    Amount{sortArrow('amount')}
                  </th>
                  {isAdmin && <th style={{ fontSize: 13 }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(txn => (
                  <tr key={txn.id}>
                    <td style={{ fontSize: 13 }}>{formatDate(txn.date)}</td>
                    <td style={{ fontSize: 13 }}>{txn.category}</td>
                    <td>
                      <span className={`badge ${txn.type === 'income' ? 'badge-income' : 'badge-expense'}`}
                        style={{ fontSize: 11, padding: '4px 8px', borderRadius: 6 }}>
                        {txn.type === 'income' ? '↑ Income' : '↓ Expense'}
                      </span>
                    </td>
                    <td
                      className={txn.type === 'income' ? 'text-success fw-semibold' : 'text-danger fw-semibold'}
                      style={{ fontSize: 13 }}
                    >
                      {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                    </td>
                    {isAdmin && (
                      <td>
                        <div className="d-flex gap-1">
                          <button className="btn btn-sm btn-outline-primary py-0 px-2"
                            style={{ fontSize: 12 }} onClick={() => openEdit(txn)}>
                            Edit
                          </button>
                          <button className="btn btn-sm btn-outline-danger py-0 px-2"
                            style={{ fontSize: 12 }} onClick={() => deleteTransaction(txn.id)}>
                            Del
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>


      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: 'rgba(0,0,0,0.4)', zIndex: 1050 }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="card border-0 shadow p-4"
            style={{ width: 360, borderRadius: 12 }}
            onClick={e => e.stopPropagation()}
          >
            <h6 className="mb-3 fw-semibold">{editingId ? 'Edit transaction' : 'Add transaction'}</h6>

            <div className="mb-2">
              <label className="form-label" style={{ fontSize: 13 }}>Date</label>
              <input type="date" className="form-control form-control-sm"
                value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>

            <div className="mb-2">
              <label className="form-label" style={{ fontSize: 13 }}>Category</label>
              <input type="text" className="form-control form-control-sm" placeholder="e.g. Groceries"
                value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} />
            </div>

            <div className="mb-2">
              <label className="form-label" style={{ fontSize: 13 }}>Amount (₹)</label>
              <input type="number" className="form-control form-control-sm" placeholder="0"
                value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
            </div>

            <div className="mb-3">
              <label className="form-label" style={{ fontSize: 13 }}>Type</label>
              <select className="form-select form-select-sm"
                value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button className="btn btn-sm btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-sm btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}