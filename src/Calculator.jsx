import React, {useState} from 'react'
import "./Calculator.css";

const Calculator = () => {

     const[value,setValue]=useState("")

  return (
     <div class="back">
    <div class="display"><input value={value} readOnly></input></div>
    <div class="container">
        <button class="btn-C" onClick={()=>setValue("")}>C</button>
        <button class="btn-X" onClick={()=>setValue(value.toString().slice(0,-1))}>X</button>
        <button onClick={()=>setValue(value + "%")} >%</button>
        <button onClick={()=>setValue(value + "7")} >7</button>
        <button onClick={()=>setValue(value + "8")} >8</button>
        <button onClick={()=>setValue(value + "9")}>9</button>
        <button onClick={()=>setValue(value + "+")} >+</button>
        <button onClick={()=>setValue(value + "4")}>4</button>
        <button onClick={()=>setValue(value + "5")}>5</button>
        <button onClick={()=>setValue(value + "6")}>6</button>
        <button onClick={()=>setValue(value + "-")} >-</button>
        <button onClick={()=>setValue(value + "1")}>1</button>
        <button onClick={()=>setValue(value + "2")} >2</button>
        <button onClick={()=>setValue(value + "3")}>3</button>
        <button onClick={()=>setValue(value + "*")}>*</button>
        <button onClick={()=>setValue(value + "0")}>0</button>
        <button onClick={()=>setValue(value + ".")}>.</button>
        <button onClick={()=>setValue(value + "/")}>/</button>
        <button class="btn-e" onClick={()=>setValue(eval(value).toString())}>=</button>




     </div>

    </div>
  )
}

export default Calculator