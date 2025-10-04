const UserModel = require("../Models/Users");
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")

const signup=async(req,res)=>{
    try{
 const {name,email,password}=req.body
 const user= await UserModel.findOne({email})
 if(user){
    return res.status(400).json({message:"user already exist,you can login",success:false})
 }
 const hashedPassword = await bcrypt.hash(password, 10);
    const userModel = new UserModel({
      name,
      email,
      password: hashedPassword, 
    });

 await userModel.save()

 res.status(200).json({
    message:"user registered successfully",success:true
 })
    }catch(err){
res.status(500).json({
    message:"internal server error",success:false
 })
    }
} 




const login=async(req,res)=>{
    try{
 const {email,password}=req.body
 const user= await UserModel.findOne({email})
 const errorMsg="Auth failed email or password is wrong"
 if(!user){
    return res.status(403).json({message:errorMsg,success:false})
 }
 const isPassEqual=await bcrypt.compare(password,user.password)
 if(!isPassEqual){
     return res.status(403).json({message:errorMsg,success:false})

 }
 const jwtToken=jwt.sign(
    {email:user.email,_id:user._id},
    process.env.SECRET_KEY,
    {expiresIn:"1h"}
 )
 res.status(200).json({
    message:"user login successfully",
    success:true,
    token:jwtToken,
    email:user.email,
    name:user.name
 })
    }catch(err){
res.status(500).json({
    message:"internal server error",success:false
 })
    }
} 

module.exports={
    signup,
    login
}


