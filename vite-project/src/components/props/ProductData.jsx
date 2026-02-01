import React from 'react'

const ProductData = ({data}) => {
  return (
    <div>
        <h1>{data.title}</h1>
        <h2>{data.price}</h2>
        <h2>{data.category}</h2>
        <h4>{data.rating}</h4>
    </div>
  )
}

export default ProductData