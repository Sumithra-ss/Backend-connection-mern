const express=require('express')
const app=express()
app.use(express.json())
const testRouter=require('./routes/testRouter')

app.use('/post',testRouter)


module.exports=app