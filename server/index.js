const express = require('express')
const mongoose = require('mongoose')
const Task = require('./task.model')
const cors = require('cors')
 require('dotenv').config()
app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded())

app.get('/get',async (req,res)=>{
    try{
        const tasks = await Task.find({})
        res.status(200).json(tasks)
    }catch(err){
        res.status(500).json({message:err.message})
    }
})

app.post('/post',async(req,res)=>{
  try{
    const task = await Task.create(req.body)
    res.status(200).json(task)    
  }catch(err){
    res.status(500).json({message:err.message})
  }
})
app.delete('/del/:id',async(req,res)=>{
  try{
    
    const {id} =req.params;
    console.log(id)
    await Task.findByIdAndDelete(id);
  }catch(err){
    res.status(500).json(err.message)
  }

})

mongoose.connect(process.env.ATLAS_URI)
.then(()=>app.listen(3000,()=>{console.log("Server running on port 3000")})
).catch(()=>console.log("something failed"))