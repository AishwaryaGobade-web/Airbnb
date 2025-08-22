import React from 'react'
import "./Signup.css"
import { BsPersonAdd } from "react-icons/bs";


const Signup = () => {
      const handleFormSubmit = (e) => {
       e.preventDefault(); 
       alert(" SignUp Successfully.....")
      
     }

  return (
    <div id='signup'>
         <form action="" onSubmit={handleFormSubmit}>
             <span id='signuptitle'>Signup Page</span>
            <div className="list">
                  <label htmlFor="name">UserName</label>
                  <input type="text" id='name' required />
            </div>
            <div className="list">
                   <label htmlFor="email">Email</label>
                   <input type="email" id="email" required />
            </div>
            <div className="list">
                  <label htmlFor="pass1">Password</label>
                  <input type="password"  id="pass1" required />
            </div>
             <div className="list">
                  <label htmlFor="pass2">Conform Password</label>
                  <input type="password"  id="pass2" required />
            </div>
            <button id='signupbtn'>SignUp <BsPersonAdd /></button>
             
             
        </form>
    </div>
  )
}

export default Signup