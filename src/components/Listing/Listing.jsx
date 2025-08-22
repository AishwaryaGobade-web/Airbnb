import React, { useContext } from 'react'
import "./Listing.css"
import { IoMdAddCircleOutline } from "react-icons/io";
import { dataContext } from '../../Context/Usercontext';

const Listing = () => {
  let {
      title,
      setTitle,
      addListing,
      setAddListing,
      addImage1,
      setAddImage1,
      addImage2, 
      setAddImage2,
      addImage3, 
      setAddImage3,
      price, 
      setPrice
      } = useContext(dataContext)

    const handleChnage=(e)=>{
       setTitle(e.target.value)
    }
    const handleImage1Change=(e)=>{
      setAddImage1(e.target.files[0])
    }
      const handleImage2Change=(e)=>{
      setAddImage2(e.target.files[0])
    }
      const handleImage3Change=(e)=>{
      setAddImage3(e.target.files[0])
    }
    const handlePriceChange=(e)=>{
      setPrice(e.target.value)
    }
    const handleFormSubmit = (e) => {
    e.preventDefault(); 
    alert(" Add Listing Successfully.....")
    setAddListing(true)
     }

  return (
    <div id='Listing'>
        <form action="" onSubmit={handleFormSubmit}>
                      <span id='listingtitle'>Add Your Listing</span>
                    <div className="list">
                          <label htmlFor="title">Title</label>
                          <input type="text" id='title' required  onChange={handleChnage} value={title}/>
                    </div>
                    <div className="list">
                           <label htmlFor="des">Description</label>
                           <textarea id="des"></textarea>
                    </div>
                    <div className="list">
                          <label htmlFor="img1">Image1</label>
                          <input type="file"  id="img1" required  onChange={handleImage1Change}/>
                    </div>
                      <div className="list">
                          <label htmlFor="img2">Image2</label>
                          <input type="file"  id="img2" required  onChange={handleImage2Change} />
                    </div>
                     <div className="list">
                          <label htmlFor="img3">Image3</label>
                          <input type="file"  id="img3" required  onChange={handleImage3Change}/>
                    </div>
                     <div className="list">
                          <label htmlFor="price">Price</label>
                          <input type="text"  id="price" required  onChange={handlePriceChange} value={price}/>
                    </div>
                     <div className="list">
                          <label htmlFor="loc">Location</label>
                          <input type="text"  id="loc" />
                    </div>
                    <button id='listingbtn'>Add <IoMdAddCircleOutline /></button>
                     
                     
                </form>
    </div>
  )
}

export default Listing