import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router-dom"
import './index.css'
import App from './App.jsx'
import Home from './components/Home/Home.jsx'
import Login from './components/Login/Login.jsx'
import Signup from './components/Signup/Signup.jsx'
import Houses from './Houses/Houses.jsx'
import Listing from './components/Listing/Listing.jsx'
import Usercontext from './Context/Usercontext.jsx'
import Contact from './components/Contact/Contact.jsx'

const router = createBrowserRouter(createRoutesFromElements(
      <Route path='/' element={<App/>}>
            <Route path='' element={<Home/>}  /> 
            <Route path='login' element={<Login/>}/>
            <Route  path='signup' element={<Signup/>}/>
            <Route path='houses' element={<Houses/>}/>
            <Route path='listing' element={<Listing/>}  />
            <Route path='contact' element={<Contact/>}/>
      </Route>
))




createRoot(document.getElementById('root')).render(
  <StrictMode>
        <Usercontext>
            <RouterProvider router={router}/>
        </Usercontext>
  </StrictMode>,
)
