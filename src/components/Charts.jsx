import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, ArcElement, BarElement, Tooltip, Legend, Filler
} from 'chart.js'
import { Line, Doughnut, Bar } from 'react-chartjs-2'
import { balanceHistory } from '../data/mockData'
import { getExpensesByCategory, getMonthlyTotals } from '../utils/helpers'
import { useApp } from '../context/AppContext'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement,
  ArcElement, BarElement, Tooltip, Legend, Filler)

const CATEGORY_COLORS = [
  '#4361ee','#06d6a0','#ffd166','#ef476f','#8338ec','#118ab2','#073b4c'
]


export function BalanceLineChart() {
  const data = {
    labels: balanceHistory.map(d => d.month),
    datasets: [{
      label: 'Balance',
      data: balanceHistory.map(d => d.balance),
      borderColor: '#4361ee',
      backgroundColor: 'rgba(67, 97, 238, 0.1)',
      tension: 0.4,
      fill: true,
      pointRadius: 4,
      pointBackgroundColor: '#4361ee',
    }]
  }

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: {
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { callback: v => '₹' + (v / 1000) + 'k' }
      }
    }
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h6 className="text-muted mb-3" style={{ fontSize: 13 }}>Balance over time</h6>
        <Line data={data} options={options} />
      </div>
    </div>
  )
}

// --- Doughnut Chart: Expenses by Category ---
export function ExpenseDonutChart() {
  const { transactions } = useApp()
  const byCategory = getExpensesByCategory(transactions)
  const labels = Object.keys(byCategory)
  const values = Object.values(byCategory)

  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: CATEGORY_COLORS,
      borderWidth: 0,
    }]
  }

  const options = {
    responsive: true,
    cutout: '65%',
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12 } }
    }
  }

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body">
        <h6 className="text-muted mb-3" style={{ fontSize: 13 }}>Expenses by category</h6>
        <Doughnut data={data} options={options} />
      </div>
    </div>
  )
}

// --- Bar Chart: Monthly Income vs Expense ---
export function MonthlyBarChart() {
  const { transactions } = useApp()
  const monthly = getMonthlyTotals(transactions)

  const data = {
    labels: monthly.map(m => m.month),
    datasets: [
      {
        label: 'Income',
        data: monthly.map(m => m.income),
        backgroundColor: '#06d6a0',
        borderRadius: 4,
      },
      {
        label: 'Expense',
        data: monthly.map(m => m.expense),
        backgroundColor: '#ef476f',
        borderRadius: 4,
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
    scales: {
      x: { grid: { display: false } },
      y: {
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { callback: v => '₹' + (v / 1000) + 'k' }
      }
    }
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h6 className="text-muted mb-3" style={{ fontSize: 13 }}>Monthly income vs expenses</h6>
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}