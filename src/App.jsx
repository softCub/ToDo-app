import { useState,useEffect } from 'react'
import './index.css'
import Create from './create'
import Task from './task'

function App() {
  const [task,setTask]=useState([]);
    useEffect(()=>{
        const fun=async()=>{
        const res = await fetch("http://localhost:3000/get").then(data=>data.json()).then(res=>setTask(res))
       
        }
        fun()
       
    },);

  return (
    <>
    <div className='w-screen h-screen '>
      <div>
        <Create />
      </div>
      <div id='task-box' className='bg-white text-black p-4 m-2'>
        
        {task.map((t)=>(
          <Task key={t._id} taskid={t._id} value={t.task} />
        ))}
      </div>
    </div>
    </>
  )
}

export default App
