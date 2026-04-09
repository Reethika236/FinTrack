// Format number as Indian Rupee currency string
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

// Format ISO date string → "Apr 08, 2026"
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: '2-digit' })

// Sum all income transactions
export const getTotalIncome = (transactions) =>
  transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)

// Sum all expense transactions
export const getTotalExpenses = (transactions) =>
  transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)

// Group expenses by category → { Groceries: 4500, Rent: 30000, ... }
export const getExpensesByCategory = (transactions) => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    }, {})
}

export const getHighestSpendingCategory = (transactions) => {
  const byCategory = getExpensesByCategory(transactions)
  return Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]
}


export const getMonthlyTotals = (transactions) => {
  const map = {}
  transactions.forEach(t => {
    const key = t.date.slice(0, 7) 
    if (!map[key]) map[key] = { month: key, income: 0, expense: 0 }
    map[key][t.type] += t.amount
  })
  return Object.values(map).sort((a, b) => a.month.localeCompare(b.month))
}

export const exportToCSV = (transactions) => {
  const header = ['Date', 'Category', 'Type', 'Amount']
  const rows = transactions.map(t => [t.date, t.category, t.type, t.amount])
  const csv = [header, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}