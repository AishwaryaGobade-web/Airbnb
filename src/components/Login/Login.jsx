import React from 'react'
import "./Login.css"
import { IoLogInOutline } from "react-icons/io5";

const Login = () => {

  const handleFormSubmit = (e) => {
    e.preventDefault(); // page refresh stop
    alert("Login Successfully.....")
  }

  return (
    <div id='login'>
      <form onSubmit={handleFormSubmit}>
        <span id='logintitle'>Login Page</span>
        <div className="list">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" required />
        </div>
        <div className="list">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" required />
        </div>
        <button id='loginbtn' type="submit">Login <IoLogInOutline /></button>
      </form>
    </div>
  )
}

export default Login
