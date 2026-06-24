require('dotenv').config()
const express=require("express")

const app=express()

const port=process.env.PORT || 3000

app.get('/',(req,res)=>{
      res.send("hello  world");
})

app.get('/twitter',(req,res)=>{
    res.send("amankumar.com")
})

app.get('/login',(req,res)=>{
    res.send('<h1>Please login chai aur code.</h1>')
})

app.listen(port,()=>{
    console.log(`Example app listening at ${port}`);
    
})

