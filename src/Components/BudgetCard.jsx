import React from 'react'
import { Wallet } from "lucide-react";

function BudgetCard() {
    const budget = 50000;
    const spent = 18500;
    const remaining = budget -spent;
    const progress = (spent / budget) * 100;
  return (
    <div className='container mt-5'>

        <div className='card shadow-sm border-0 rounded-4 p-4'>
            <div className='d-flex align-items-center justify-content-center gap-2 mb-4'>
                <Wallet size={32} className="text-primary" />
                <h3 className='fw-bold text-primary m-0'>
                    Monthly Budget 
                </h3>
            </div>
            <div className='mb-4'>
                <div className='d-flex justify-content-between mb-3'>
                    <span className='text-secondary'>Budget : </span>
                    <span className=' fw-bold text-primary'>₹{budget.toLocaleString()}</span>
                </div>
                <div className='d-flex justify-content-between mb-3'>
                    <span className='text-secondary'>Spent :</span>
                    <span className='fw-bold text-danger'>₹{spent.toLocaleString()}</span>
                </div>
                <div className='d-flex justify-content-between'>
                    <span className='text-secondary'>Remaining :</span>
                    <span className='fw-bold text-success'>₹{remaining.toLocaleString()}</span>
                </div>
            </div>

            {/* Progress Details */}
            <div className='d-flex justify-content-between mb-2'>
                <span className='text-secondary'>Budget Usage</span>
                <span className='fw-bold'>{progress.toFixed(0)}%</span>
            </div>
            <div className='progress ' style={{height:"12px"}}>
                <div className='progress-bar bg-success' role='progressbar'
                style={{ width: `${progress}%` }}
                aria-valuenow={progress}
                aria-valuemin="0"
                aria-valuemax="100">

                </div>
                <p className="text-success fw-semibold mt-3 mb-0">
                    ✓ You're within your budget.
                </p>
            </div>
        </div>
        
    </div>
  )
}

export default BudgetCard