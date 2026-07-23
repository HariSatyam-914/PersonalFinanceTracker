import { useState } from 'react'
import './App.css'
import {BrowserRouter} from 'react-router-dom'
import Navbar from './Components/Navbar'
import SummaryCard from './Components/SummaryCard'
import BudgetCard from './Components/BudgetCard'
import TransactionForm from './Components/TransactionForm'
import TransactionList from './Components/TransactionList'


function App() {

  return (

    <div>
      <Navbar/>
      <div className='container my-5'>
          <SummaryCard/>

          <div className='my-4'>
            <BudgetCard/>
          </div>

          <div className='row g-4'>
            <div className='col-lg-6'>
              <TransactionForm/>
            </div>
            <div className='col-lg-6'>
                <TransactionList/>
            </div>
          </div>

      </div>
      
      
      
      
    </div>

  )
}

export default App
