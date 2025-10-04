const jwt=require("jsonwebtoken")


const ensureAuthenticated=(req,res,next)=>{

    const auth=req.headers['authorization']
    if(!auth){
        return res.status(400).json({"message": "unauthorized jwt token is required"})
    }
    try{
const decoded =jwt.verify(auth,process.env.SECRET_KEY)
req.user=decoded
next()


    }catch(error){
        return res.status(400).json({"message": "unauthorized wrong jwt token "})
    }
}

module.exports=ensureAuthenticated