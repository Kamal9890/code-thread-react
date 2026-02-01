import React from 'react'
import ProductData from './ProductData'

const Product = () => {

 let showproduct=   [
  { "id": 1, "title": "Nike Air Max", "price": 120, "category": "Shoes", "rating": 4.5 },
  { "id": 2, "title": "Adidas Ultraboost", "price": 140, "category": "Shoes", "rating": 4.6 },
  { "id": 3, "title": "Puma Running Shoes", "price": 95, "category": "Shoes", "rating": 4.2 },
  { "id": 4, "title": "Reebok Sports Shoes", "price": 90, "category": "Shoes", "rating": 4.1 },
  { "id": 5, "title": "Woodland Boots", "price": 160, "category": "Shoes", "rating": 4.7 },

  { "id": 6, "title": "Apple iPhone 14", "price": 999, "category": "Mobiles", "rating": 4.8 },
  { "id": 7, "title": "Samsung Galaxy S23", "price": 899, "category": "Mobiles", "rating": 4.7 },
  { "id": 8, "title": "OnePlus 11", "price": 799, "category": "Mobiles", "rating": 4.6 },
  { "id": 9, "title": "Xiaomi Redmi Note 12", "price": 299, "category": "Mobiles", "rating": 4.3 },
  { "id": 10, "title": "Realme Narzo 60", "price": 249, "category": "Mobiles", "rating": 4.2 },

  { "id": 11, "title": "Sony Headphones", "price": 199, "category": "Electronics", "rating": 4.5 },
  

    ]



  return (
    <div>
        {
            showproduct.map((data,index)=>{
               return <ProductData key={index} data={data}/>
            })

        }
    </div>
  )
}

export default Product