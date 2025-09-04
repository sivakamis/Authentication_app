const router = require('express').Router()
const bcrypt = require('bcrypt');   
const jwt = require('jsonwebtoken');
const { loginShema, User } = require('../model/user');

//post/api/auth
router.post('/',async(req,res)=>{
    //input validate
   const {error,value}=loginShema.validate(req.body);
   if(error) return res.status(400).send(error.details[0].message)

    //find user email
    const user=await User.findOne({email:value.email.toLowerCase()})  // fixed findone -> findOne
    if(!user) return res.status(401).send('invalid email or password')  // added return

    //check user password
    const ok =await bcrypt.compare(value.password,user.passwordHash)
    if(!ok) return res.status(401).send('invalid email or password')   // added return

    //create jwt token
    const token = jwt.sign(
        {
           id:user._id,email:user.email,name:user.firstName},
           process.env.JWT_SECRET || "dev_secret_change_me",
           {expiresIn:process.env.JWT_EXPIRE_IN||'1h'}
    )
    //return token +user information
    res.send({
        message:"Logged in successfully",
        token,
        id:user._id,
        firstName:user.firstName,
        lastName:user.lastName,
        email:user.email
    })
})
module.exports= router;
