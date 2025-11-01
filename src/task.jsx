import React, { useEffect, useState } from 'react'
import './index.css'
import { IoIosCloseCircleOutline } from "react-icons/io";


export default function Task(props) {
    const func = async (del)=>{
      await console.log(`http://localhost:3000/del/${del}`)
      await fetch(`http://localhost:3000/del/${del}`,{
        method:'DELETE',
        Headers:{
          'Content-Type':'application/json'
        }
      })
    }
  return (
    <>
    <div id='tasks'  className='flex flex-row items-center m-2 justify-between ' >
        <div className='ml-2' >{props.value}{props.taskid}</div><button onClick={e=>func(props.taskid)} className=' mr-2 align-middle h-full  '><IoIosCloseCircleOutline color="#f5250a" className='transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100'/></button>
    </div>
    </>
  )
}
