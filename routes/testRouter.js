const express=require('express')

const {testGet,testGetByid,testdel,testpost,testput}=require('../Controller/testConttoller')
const testRouter=express.Router()
testRouter.get('/:id',testGetByid)
testRouter.get('/',testGet)
testRouter.post('/',testpost)
testRouter.put('/:id',testput)
testRouter.delete('/:id',testdel)

module.exports=testRouter