const mongoose=require('mongoose')
const UserSchema=new mongoose.Schema({
    name:{
        type:String,
    },
    age:{
        type:Int32Array,
    },
     age:{
        type:String,
    },
    password:{
        type:String,
    }, 
    Date:{
        type:Date,
        
    },
    
})
module.exports=mongoose.model('User',UserSchema,'users')