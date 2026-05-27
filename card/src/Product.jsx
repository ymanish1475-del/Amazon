import React from 'react'
import Price from "./Price"
import "./Product.css"


const Product = ({title,idx}) => {
    let oldPrice=["1,00,000","699","7,899","449"]
    let newPrice=["79,499","490","6,460","300"]
    let description=[
     [ "13'inch M4 chip ","Apple inteligence"],
     ["sterio headset ","3.5mm audiojack"],
     [ "Portable speaker","PartyBoost"],
     ["by Franz Kafka","paperback"]
    ]
  return (
    <>
    <div className='Product'>
    <h4>{title}</h4>
    <p>{description[idx][[0]]}</p>
    <p>{description[idx][[1]]}</p>
    <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]}/>
    </div>
    </>
  )
}

export default Product