import SummaryCard from '../components/SummaryCard'
import TransactionTable from '../components/TransactionTable'
import { BalanceLineChart, ExpenseDonutChart, MonthlyBarChart } from '../components/Charts'
import { useApp } from '../context/AppContext'
import {
  getTotalIncome, getTotalExpenses,
  getHighestSpendingCategory, getMonthlyTotals, formatCurrency
} from '../utils/helpers'

export default function Dashboard({ activePage }) {
  const { transactions } = useApp()

  const totalIncome   = getTotalIncome(transactions)
  const totalExpenses = getTotalExpenses(transactions)
  const totalBalance  = totalIncome - totalExpenses
  const totalSavings  = totalBalance
  const topCategory   = getHighestSpendingCategory(transactions)
  const monthly       = getMonthlyTotals(transactions)
  const lastTwo       = monthly.slice(-2)
  const spendDiff     = lastTwo.length === 2
    ? lastTwo[1].expense - lastTwo[0].expense
    : 0

  return (
    <>

      {activePage === 'dashboard' && (
        <div>
          <h5 className="fw-semibold mb-4">Dashboard overview</h5>

          <div className="row g-3 mb-4">
            <div className="col-12 col-md-4">
              <SummaryCard title="Total balance" value={totalBalance}
                icon="💰" colorClass="text-primary"
                subText={`${totalSavings > 0 ? '+' : ''}${((totalSavings / totalIncome) * 100).toFixed(1)}% savings rate`}
                trend={totalSavings > 0 ? 'up' : 'down'} />
            </div>
            <div className="col-12 col-md-4">
              <SummaryCard title="Total income" value={totalIncome}
                icon="📈" colorClass="text-success"
                subText={`${transactions.filter(t => t.type === 'income').length} transactions`} />
            </div>
            <div className="col-12 col-md-4">
              <SummaryCard title="Total expenses" value={totalExpenses}
                icon="📉" colorClass="text-danger"
                subText={`${transactions.filter(t => t.type === 'expense').length} transactions`} />
            </div>
          </div>

          {/* Charts */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-8">
              <BalanceLineChart />
            </div>
            <div className="col-12 col-md-4">
              <ExpenseDonutChart />
            </div>
          </div>
        </div>
      )}


      {activePage === 'transactions' && (
        <div>
          <h5 className="fw-semibold mb-4">Transactions</h5>
          <TransactionTable />
        </div>
      )}


      {activePage === 'insights' && (
        <div>
          <h5 className="fw-semibold mb-4">Financial insights</h5>


          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-md-3">
              <div className="card border-0 shadow-sm insight-card">
                <div className="card-body">
                  <p className="text-muted mb-1" style={{ fontSize: 12 }}>Total savings</p>
                  <h5 className="text-success fw-semibold">{formatCurrency(totalSavings)}</h5>
                  <p className="text-muted mb-0" style={{ fontSize: 12 }}>Income − Expenses</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-3">
              <div className="card border-0 shadow-sm insight-card" style={{ borderLeftColor: '#ef476f' }}>
                <div className="card-body">
                  <p className="text-muted mb-1" style={{ fontSize: 12 }}>Top spending category</p>
                  <h5 className="text-danger fw-semibold">{topCategory ? topCategory[0] : '—'}</h5>
                  <p className="text-muted mb-0" style={{ fontSize: 12 }}>
                    {topCategory ? formatCurrency(topCategory[1]) : ''}
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-3">
              <div className="card border-0 shadow-sm insight-card" style={{ borderLeftColor: '#06d6a0' }}>
                <div className="card-body">
                  <p className="text-muted mb-1" style={{ fontSize: 12 }}>Savings rate</p>
                  <h5 className="text-info fw-semibold">
                    {((totalSavings / totalIncome) * 100).toFixed(1)}%
                  </h5>
                  <p className="text-muted mb-0" style={{ fontSize: 12 }}>Of total income</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-3">
              <div className="card border-0 shadow-sm insight-card" style={{ borderLeftColor: '#ffd166' }}>
                <div className="card-body">
                  <p className="text-muted mb-1" style={{ fontSize: 12 }}>Month-over-month spending</p>
                  <h5 className={spendDiff >= 0 ? 'text-danger fw-semibold' : 'text-success fw-semibold'}>
                    {spendDiff >= 0 ? '+' : ''}{formatCurrency(spendDiff)}
                  </h5>
                  <p className="text-muted mb-0" style={{ fontSize: 12 }}>
                    {spendDiff >= 0 ? 'Increased vs last month' : 'Decreased vs last month'}
                  </p>
                </div>
              </div>
            </div>
          </div>


          <MonthlyBarChart />
        </div>
      )}
    </>
  )
}