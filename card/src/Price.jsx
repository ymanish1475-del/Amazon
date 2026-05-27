import React from 'react'

const Price = ({oldPrice,newPrice}) => {
  let oldstyles={
    textDecorationLine:"line-through"
  }
  let newStyles={
    fontWeight:"bold"
  }
  let styles={
    backgroundColor:"yellow",
    height:"30px",
    borderRadius:"6px"
  }
  return (
    <>
    <div style={styles}>
    <span style={oldstyles}>{oldPrice}</span>
    &nbsp; &nbsp;
    <span style={newStyles}>{newPrice}</span>
    </div>
    </>
  )
}

export default Price