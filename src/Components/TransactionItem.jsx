import React from 'react'

function TransactionItem({transaction}) {
     const amountClass =
    transaction.type === "Income"
      ? "text-success"
      : "text-danger";
  return (
    <div className='border rounded-4 p-4 mb-3'>
        <div className='d-flex justify-content-between align-items-start'>

            <div>
                <h5 className='fw-semibold mb-1'>
                    {transaction.title}
                </h5>

                <div className='text-muted small'>
                    {transaction.category} 
                </div>
                <div className='text-muted small'>
                    {transaction.date}
                </div>
            </div>

            <h5 className={`fw-bold ${amountClass}`}>
            ₹{transaction.amount.toLocaleString()}
        </h5>
        </div>

        <div className='d-flex justify-content-end gap-2 mt-3'>
            <button className='btn btn-outline-primary btn-sm'>
                Edit
            </button>
            <button className='btn btn-outline-danger btn-sm'>
                Delete
            </button>
        </div>
        

    </div>

  )
}

export default TransactionItem