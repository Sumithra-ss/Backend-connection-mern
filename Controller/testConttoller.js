const User = require("../Models/User")


const testConroller =
{
   testGet: async(req,res)=>{
    try
    {
        const Users=await User.find()
        res.status(200).json(Users)
    
    res.json({message:'Hello Get'})
    }catch{console.error();
    }
    {
        }
},
testGetByid: async(req,res)=>{
    try
    {
        const {id}=req.params
        const Users=await User.findById(id)
        console.log(Users)
        res.status(200).json({Users})
    
    res.json({Users})
    }catch{console.error();
    }
    {
        }
},
testput: async(req,res)=>{
    try
    {
        const {id}=req.params
        const {name}=req.body
await User.findByIdAndUpdate(id,{name})
    
    res.json({message: "Success "})
    }catch{console.error();
    }
    {
        }
},
testpost : (req,res)=>{
    // res.json({message:'Hello put'})
    try
    {
   const {name,password}=req.body
   const newUser=new User({
    name,
    password

   })
   console.log(req.body)
   newUser.save()
   res.json({message:'saved successfully'})
   }catch(error){
    console.log(error)
   }
},
testdel : async(req,res)=>{
    try
    {
    const {id}=req.params
    await User.findByIdAndDelete(id)

    res.json({message:'User deleted Successful'}) 
}catch(error)
    {
        console.log(error)
        }
},

}
module.exports=testConroller

