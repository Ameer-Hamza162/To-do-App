import React from 'react'
import { FaCheckCircle } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { ImRadioUnchecked } from "react-icons/im";

const TodoItems = ({text,id,isComplete,deleteTodo,toggle}) => {
  return (
        <div className='flex items-centre gap-4 my-3'>
                 <div className='flex flex-1 items-center cursor-pointer'>
                    <div onClick={()=>{toggle(id)}}>
                    {
                         isComplete ? (< FaCheckCircle size={25} color='red'
                         />

                         ) : (
                               <ImRadioUnchecked size={25} color='red' />
                         )
                    }
                    </div>
                      <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500 ${isComplete ? "line-through":""}`}>{text}</p>
                 </div>
                      <RiDeleteBinLine onClick={()=>{deleteTodo(id)}} className='delete-icon' size={25} color='blue'/>   
        </div>
  )
}

export default TodoItems