import React, { useState } from 'react'
import AllCards from './AllCards'
import products from './data'

const Home = () => {

    const [value,setValue] = useState()
    const [filterdata,setFilterData] = useState(products)

    const handleproducts =()=>{

       const res = filterdata.filter((item) => 
        item.title.toLowerCase().includes(value.toLowerCase()))
       setFilterData(res)
       
        

    }
    
    return (
    <div>
    
        <h1>Raste ka mall sasate me </h1>
        <input onChange={(e)=>setValue(e.target.value)}  type="text" placeholder='kya karege search' />
        <button onClick={handleproducts} >Search</button>
        <AllCards products={filterdata}/>
    </div>
  )
}

export default Home