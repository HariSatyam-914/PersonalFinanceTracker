import { useState } from 'react'
import './App.css'
import {BrowserRouter} from 'react-router-dom'
import Navbar from './Components/Navbar'
import SummaryCard from './Components/SummaryCard'
import BudgetCard from './Components/BudgetCard'
import TransactionForm from './Components/TransactionForm'


function App() {

  return (

    <div>
      <Navbar/>
      <SummaryCard/>
      <BudgetCard/>
      <TransactionForm/>
    </div>

  )
}

export default App
