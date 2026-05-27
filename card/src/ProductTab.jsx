import React from 'react'
import Product from "./Product"

const ProductTab = () => {
  return (
    <>
    <div id="ProductTab">
    <Product title={"Apple Mac"} idx={0}/>
    <Product title={"ehs-64"} idx={1}/>
    <Product title={"jbl flip-6"} idx={2}/>
    <Product title={"Metamorphosis"} idx={3}/>
    </div>
    </>
  )
}

export default ProductTab