import React from 'react'

const AllCards = ({products}) => {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
  {
    products.map((data, index) => (
      <div key={index} style={{ textAlign: "center" }}>
        <img src={data.image} alt={data.title} width="150" />
        <h1 style={{fontSize:"18px"}}>{data.title}</h1>
        <h2 style={{fontSize:"18px"}}>₹{data.price}</h2>
      </div>
    ))
  }
</div>

  )
}

export default AllCards