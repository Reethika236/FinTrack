import { createContext, useContext, useState, useEffect } from 'react'
import { transactions as mockTransactions } from '../data/mockData'

const AppContext = createContext()

export function AppProvider({ children }) {
  // Load from localStorage if available, else use mock data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fd_transactions')
    return saved ? JSON.parse(saved) : mockTransactions
  })

  const [role, setRole] = useState('admin')      
  const [darkMode, setDarkMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('all') 
  const [sortConfig, setSortConfig] = useState({ field: 'date', order: 'desc' })

  
  useEffect(() => {
    localStorage.setItem('fd_transactions', JSON.stringify(transactions))
  }, [transactions])


  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
  }, [darkMode])



  const addTransaction = (txn) => {
    const newTxn = { ...txn, id: Date.now() }
    setTransactions(prev => [newTxn, ...prev])
  }

  const editTransaction = (id, updated) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t))
  }

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }


  const filteredTransactions = transactions
    .filter(t => {
      const q = searchQuery.toLowerCase()
      const matchesSearch = t.category.toLowerCase().includes(q) ||
        String(t.amount).includes(q)
      const matchesFilter = filterType === 'all' || t.type === filterType
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      const { field, order } = sortConfig
      const valA = field === 'date' ? new Date(a.date) : a.amount
      const valB = field === 'date' ? new Date(b.date) : b.amount
      return order === 'asc' ? valA - valB : valB - valA
    })

  return (
    <AppContext.Provider value={{
      transactions, filteredTransactions,
      role, setRole,
      darkMode, setDarkMode,
      searchQuery, setSearchQuery,
      filterType, setFilterType,
      sortConfig, setSortConfig,
      addTransaction, editTransaction, deleteTransaction,
    }}>
      {children}
    </AppContext.Provider>
  )
}


export const useApp = () => useContext(AppContext)