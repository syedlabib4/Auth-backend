
const { login, signup } = require("../Controllers/AuthController");
const { signUpValidation, LoginValidation } = require("../Middlewares/AuthValidation");
const router=require("express").Router();


router.post("/login",LoginValidation,login)
router.post("/signup",signUpValidation,signup)


module.exports=router;


