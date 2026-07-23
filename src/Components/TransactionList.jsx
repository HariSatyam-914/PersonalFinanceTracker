import React from 'react'
import TransactionItem from './TransactionItem';

function TransactionList() {
    const transactions = [
    {
        id: 1,
        title: "Salary",
        category: "Salary",
        type: "Income",
        amount: 50000,
        date: "01 Jul 2026",
    },
    {
        id: 2,
        title: "Groceries",
        category: "Food",
        type: "Expense",
        amount: 1250,
        date: "03 Jul 2026",
    },
    {
        id: 3,
        title: "Fuel",
        category: "Transport",
        type: "Expense",
        amount: 900,
        date: "05 Jul 2026",
    },
    {
        id: 4,
        title: "Fuel",
        category: "Transport",
        type: "Expense",
        amount: 900,
        date: "06 Jul 2026",
    },
  ];

  return (
    <div className='card shadow-sm rounded-4 p-4 h-100'>

    <h2 className='fw-bold text-center mb-4'>
      Recent Transactions
    </h2>
    <div className="transaction-scroll">
    {transactions.length === 0 ? (
      <div className='text-center py-5'>
        <h5>No Transactions</h5>
        <p className='text-muted mb-0'>
          Add your first transaction to get started
        </p>
      </div>
    ) : (
      transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
        />
      ))
    )}
    </div>

  </div>
  )
}

export default TransactionList