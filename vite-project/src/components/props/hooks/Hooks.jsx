import React, { useState } from 'react'

const Hooks = () => {

    // hooks

    const [count,setCount] = useState(0)

    const increaseBtn = ()=>{
        setCount((count)=> count+1)

    }

    const decreaseBtn= ()=>{
        count !=0 ? setCount(count-1) : (count=0)

    }

  return (


    <div>
        <button onClick={increaseBtn}>increase</button>
        <h1>{count}</h1>
        <button onClick={decreaseBtn}>decrease</button>
    </div>
  )
}

export default Hooks