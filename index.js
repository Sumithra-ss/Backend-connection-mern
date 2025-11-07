const app=require("./app")
const mongoose=require('mongoose')
require('dotenv').config()
mongoose.connect(process.env.MANGODB_URI)
.then(()=> {
    console.log(' Connected successfully')
    app.listen(3002,'localhost',()=>{
    console.log('Server running is on http://localhost:3002')

} )
})
.catch((err)=>{
    console.log(' not Connected successfully',err)
})

