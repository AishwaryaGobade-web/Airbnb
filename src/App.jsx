import React from 'react'
import "./App.css"
import Nav from './components/Nav/Nav'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer/Footer'


const App = () => {
  return (
    <div>
        <Nav/>
        <Outlet/>
        <Footer/>
        
     
    </div>
  )
}

export default App