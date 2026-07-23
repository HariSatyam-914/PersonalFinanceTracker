import React, { useState } from 'react'

function TransactionForm() {

    const [transaction,setTransaction] = useState({
        title:"",
        amount:"",
        type:"",
        category:"",
        date:"",
        description:"",
    })

    const handleChange = (e) => {
        const {name,value} = e.target;
        setTransaction((prev)=>({
            ...prev,
            [name]:value
        }))
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(transaction);
    }
  return (
  <div className="card shadow-sm rounded-4 p-4 h-100">

    <h2 className="fw-bold text-center mb-4">
      Add Transaction
    </h2>

    <form onSubmit={handleSubmit}>

      <div className="mb-3">
        <label className="form-label text-muted">
          Title
        </label>

        <input
          type="text"
          className="form-control"
          name="title"
          placeholder="Enter transaction title"
          value={transaction.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label text-muted">
            Amount
          </label>

          <input
            type="number"
            className="form-control"
            name="amount"
            placeholder="Enter amount"
            value={transaction.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label text-muted">
            Type
          </label>

          <select
            className="form-select"
            name="type"
            value={transaction.type}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label text-muted">
            Category
          </label>

          <select
            className="form-select"
            name="category"
            value={transaction.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Education</option>
            <option>Entertainment</option>
            <option>Salary</option>
            <option>Freelance</option>
            <option>Gift</option>
            <option>Other</option>
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label text-muted">
            Date
          </label>

          <input
            type="date"
            className="form-control"
            name="date"
            value={transaction.date}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="form-label text-muted">
          Description
        </label>

        <textarea
          className="form-control"
          rows="4"
          name="description"
          value={transaction.description}
          onChange={handleChange}
          placeholder="Optional description"
        />
      </div>

      <div className="d-grid mt-auto">
        <button
          type="submit"
          className="btn btn-primary rounded-pill py-2"
        >
          + Add Transaction
        </button>
      </div>

    </form>

  </div>
);
}

export default TransactionForm