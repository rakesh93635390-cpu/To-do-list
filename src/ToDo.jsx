import React,{useState} from 'react'
import './To-do.css';
import { FaTrashCan } from "react-icons/fa6";
import {FaEdit} from "react-icons/fa";

const ToDo = () => {
 
let [items,setitems]=useState([
       {id:1, lable:"python",checked:true},
       {id:2, lable:"C++",checked:true},
       {id:3, lable:"Java",checked:false}
    ])
    let [newitems,setNewitems]=useState("")

    let handel=(id) =>{
      let listr=items.map((item)=>{
        return item.id===id ? {...item,checked : !item.checked} :item
      })
      setitems(listr)
    }
let [currentEleId,setcurrentEleId]=useState(null)

   
    
let handelDelete=(id)=>{
  let newitem=items.filter(item => item.id!== id)
  .map((item ,index) =>{
    return{
      ...item,id : index
    }
  })
  setitems(newitem)
}
let handelAddorsaveItem=()=>{

if(isEditing){
  let newlistItems=items.map((item)=>{
    return item.id===currentEleId ? {...item, lable:newitems}:item
  })
  setitems(newlistItems)
  setcurrentEleId(null)
  setNewitems("")
  setisediting(false)
}



else{
  setitems([...items,{id:items.length+1,lable:newitems,checked :false}])
  setNewitems("")
}
}
 let [isEditing, setisediting] =useState(false)


    let handelUpdate= (id)=>{
      setisediting(true)
      setcurrentEleId(id)
      let listItem=items.find(item=>item.id === id)
      //console.log(listItem)
     setNewitems(listItem.lable)
    }

  return (
    <div className="main">
        <h1 class="title">To-Do List App</h1>
      <div>
        <input 
        type="text"
        value={newitems}
         placeholder="Add New item"
         onChange={(e)=>{setNewitems(e.target.value)}}
         ></input> 
         <button onClick={handelAddorsaveItem}>{isEditing ? "save" : "Add"} </button>
      </div>
    <ul>
      {
        items.map((item) =>{
           return(
            <li key= {item.id} className="item">
                <input type="checkbox" checked={item.checked}
                 onChange={ ()=>{handel(item.id)}}></input>
                <label>{item.lable}</label>
                <FaEdit role="button" tabIndex={0} onClick={()=>handelUpdate(item.id)}/>

                <FaTrashCan role="button" tabIndex={0} onClick={ ()=>handelDelete(item.id)}/>

            </li>  )
        })
      }  
        </ul>    
    </div>
  )
}

export default ToDo