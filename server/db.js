const { exist } = require('joi');
const mongoose = require('mongoose')
module.exports= async() =>{
    const uri =process.env.DB;
    try{
        await mongoose.connect(uri)
        console.log("connected to mongoDB")
    }catch(err){
        console.log("connection error:",err.message);
        process.exit(1);
    }
}