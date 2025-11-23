// console.log("hello backend");
// import express from "express"
require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/instagram',(req,res)=>{
    res.send('var.shit.h')
})
app.get('/youtube',(req,res)=>{
    res.send("Welcome to youtube")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
