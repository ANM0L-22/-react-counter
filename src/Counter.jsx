import React, { useState } from "react";
import './Counter.css'
function Counter() {
  const [value, setValue] = useState(0)
  return(
    <div className="main">
         <div className="labelcount" >{value}</div>
    <div className="btnmain">
        <button className="btn"onClick={()=>setValue(value-1)}>DECREASE</button>
        <button className="btn" onClick={()=>setValue(0)}>RESET</button>
        <button className="btn"onClick={()=>setValue(value+1)}>INCREASE</button>
    </div>
    
    </div>
   
  )
}
export default Counter