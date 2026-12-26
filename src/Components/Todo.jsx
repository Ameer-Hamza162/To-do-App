import React, { useEffect, useRef, useState } from 'react'
import TodoItems from './TodoItems';
import { CiCalendar } from "react-icons/ci";
const Todo = () => {
     const[todo,setTodo] = useState(localStorage.getItem('todos')?
    JSON.parse(localStorage.getItem('todos')) : " ");
    const inputRef = useRef();
    const add = ()=>{
            const inputText = inputRef.current.value.trim();
        if(inputText === " "){
            return null;
          }
            const newTodo ={
                id: Date.now(),
                text: inputText,
                isComplete: false
            }
            setTodo((prev)=>[...prev,newTodo]);
            inputRef.current.value = "";
    }
    const deleteTodo=((id)=>{
            setTodo((prevTodo)=>{
              return  prevTodo.filter((todo) => todo.id !== id)
            })
          })
          const toggle =((id)=>{
            setTodo((prevtodos)=>{
                return prevtodos.map((todo)=>{
                    if(todo.id === id){
                        return{...todo,isComplete: !todo.isComplete}
                    }
                    return todo;
                })
            })
          })
          useEffect(()=>{
            localStorage.setItem('todos',JSON.stringify(todo))
          },[todo])
  return (
    <div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-140 rounded-md  '>
        <div className='flex gap-2 '>
            < CiCalendar size={35} className='todo-icon'/>
            <h1 className='text-3xl font-bold'>To-Do List</h1>
        </div>
        <div className=' flex items-center my-7 bg-gray-200 rounded-full '>
            <input ref={inputRef} type="text" placeholder='Add your task' className='bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600'/>
            <button onClick={add} className='border-none bg-orange-600 w-32 h-14 text-lg font-medium cursor-pointer text-white rounded-full'>ADD +</button>
        </div>
        {todo.map((item,index)=>{
            return <TodoItems key={index} text={item.text} id={item.id} isComplete={item.isComplete} deleteTodo={deleteTodo} toggle={toggle}/>
        })}
    </div>
  )
}

export default Todo