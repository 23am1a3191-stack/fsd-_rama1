import React, { useState } from 'react'

function Condition() {
    const[coin,setcoin]=useState(true)
let  message
    if(coin)
{
message="head"
}
else{
message="tails"
}
function flipfun()
{
    setcoin(!coin)
}
    return (
    <div>
      <h1>{message}</h1>
      <button onClick={flipfun}>Toss</button>
    </div>
  )
}

export default Condition
