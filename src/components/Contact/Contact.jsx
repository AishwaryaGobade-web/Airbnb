import React from 'react'
import "./Contact.css"
import { TbFileLike } from "react-icons/tb";

const Contact = () => {
  return (
    <div id='contact'>
      <form action="https://formspree.io/f/xovlzklq" method="POST">
        <span id='contacttitle'>Contact Page</span>

        <div className="list">
          <label htmlFor="name">UserName</label>
          <input type="text" id="name" name="username" required />
        </div>

        <div className="list">
          <label htmlFor="mail">Email</label>
          <input type="email" id="mail" name="email" required />
        </div>

        <div className="list">
          <label htmlFor="mess">Message</label>
          <textarea id="mess" name="message" required></textarea>
        </div>

        <button id='contactbtn' type="submit">
          Submit <TbFileLike />
        </button>
      </form>
    </div>
  )
}

export default Contact
