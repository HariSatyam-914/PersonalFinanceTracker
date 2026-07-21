import React from 'react'

function SummaryCard() {

//     const { balance, income, expense, budget } = financeData;
//     const formatINR = (amount) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//       maximumFractionDigits: 2
//     }).format(amount);
//   };

  return (
    <div className='container mt-3'>
        <div className='row justify-content-center'>
            <div className='col-md-10 col-lg-8'>
                <div className='card shadow-sm border-0 rounded-4'>
                    <div className='card-body p-4'>

                        <h4 className='text-center fw-bold mb-4 text-primary'>
                            Personal Finance Tracker
                        </h4>

                        <div className='text-center mb-4 p3 bg-light rounded-3'>
                            <h5 className='text-muted text-uppercase small fw-bold mb-2'>Current Balance </h5>
                            <h2>
                                ₹1,00,00,00,0000
                            </h2>
                        </div>
                        <hr className='text-muted opacity-25 my-4'/>

                        <div className='row g-3'>
                            <div className='col-md-4'>
                                <div className='card h-100 border-0 bg-success bg-opacity-10 border-start border-4 border-success'>
                                    <div className='card-body d-flex flex-column justify-content-center'>
                                        <div className='d-flex justify-content-between align-items-center mb-2 income-details'>
                                            <span className='h5 mb-0'>💰 Income</span>
                                                <span>₹1,00,00,0000</span>
                                        </div>
                                    </div>

                                </div>
                            </div>

                             {/* Expense box */}
                             <div className='col-md-4'>
                                <div className='card h-100 border-0 bg-danger bg-opacity-10 border-start border-4 border-danger'>
                                    <div className='card-body d-flex flex-column justify-content-center'>
                                        <div className='d-flex justify-content-between align-items-center mb-2 expense-details'>
                                            <span className='h5 mb-0'> Expense</span>
                                            <span>₹5,00,000</span>
                                        </div>

                                    </div>
                                </div>

                             </div>

                             <div className='col-md-4'>
                                <div className='card h-100 border-0 bg-primary bg-opacity-10 border-start border-4 border-primary'>
                                    <div className='card-body d-flex flex-column justify-content-center'>
                                        <div className='d-flex justify-content-between align-items-center mb-2 budget-left-details'>
                                            <span className='h5 mb-0'>Budget Left</span>
                                            <span>₹10,00,000</span>
                                        </div>

                                    </div>
                                </div>
                             </div>
                        </div>


                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SummaryCard