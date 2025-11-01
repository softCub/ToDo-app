import React from 'react'
import { useState } from 'react'

export default function Create() {
    const [task,setTask]=useState('')

    const click = async()=>{
      if(task=='')return 0;

      try{
        console.log({tast:task})
        fetch('http://localhost:3000/post',{
          method:'POST',
          headers:{'Content-Type':"application/json"},
          body:JSON.stringify({task:task})
        })
      .then(setTask(''))}catch{console.log("some shit")}
        
      
    }

  return (
    <>
    <div className='flex flex-row justify-center mt-7 mb-4'>
      <div className='border-2 border-black'>
        <input value={task}  onChange={e=>setTask(e.target.value)} className='bg-white w-100 text-black'></input>
    <button onClick={click} className='bg-black pr-1 pl-1'>Add</button>
      </div>
    </div>
    
    <h1>{task}</h1>
    </>
  )
}
