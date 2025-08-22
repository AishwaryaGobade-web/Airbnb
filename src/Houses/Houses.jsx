import React from 'react'
import "./Houses.css"
import Card from "../components/Card/Card"
import house from "../assets/house.jpg"
import house1 from "../assets/housekichen.jpg"
import house2 from "../assets/houseliving.jpg"
import farmhouse from "../assets/farmhouse2.jpg"
import farmhouse1 from "../assets/farmhouse1.jpg"
import farmhouse2 from "../assets/farmhouse.jpg"
import flat from "../assets/roomhouse.avif"
import flat1 from "../assets/roomhouse1.avif"
import flat2 from "../assets/roomhouse3.avif"
import villa from "../assets/villa.jpg"
import villa1 from "../assets/villa1.jpg"
import villa2 from "../assets/villa3.jpg"

const Houses = () => {
  return (
    <div id='houses'>
         <Card image1={house} image2={house1} image3={house2} title={"3BHK Villa in Pune"} price={"40,000"} />
      <Card image1={farmhouse} image2={farmhouse1} image3={farmhouse2} title={"1BHK farmhouse in Mumbai"} price={"60,000"} />
      <Card image1={flat} image2={flat1} image3={flat2} title={"2BHK flat in Bhopal"} price={"90,000"} />
      <Card image1={villa} image2={villa1} image3={villa2} title={"3BHK Villa in Lonavala"} price={"40,000"} />
    </div>
  )
}

export default Houses