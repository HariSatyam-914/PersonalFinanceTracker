import React from 'react'

function Navbar() {
  return (
    <div>
        <nav className='navbar navbar-expand-lg bg-body-tertiary'>
            <div className='container-fluid'>
                <a className ='navbar-brand' href="#">Personal Finance Tracker</a>

                <div className='collapse navbar-collapse d-lg-flex justify-content-center'>
                    <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
                        <li className='nav-item px-3'>
                            <a className='nav-linlk-active text-decoration-none' href="">DashBoard</a>
                        </li>
                        <li className='nav-item px-3'>
                            <a href="" className='text-decoration-none'>Settings</a>
                        </li>
                        
                    </ul>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default Navbar