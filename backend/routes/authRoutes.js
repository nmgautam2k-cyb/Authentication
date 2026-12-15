import express from "express";
//import jwt from "jsonwebtoken";
import { register,login } from "../controllers/authController.js";
//import passport from "passport";

const router = express.Router();
router.post("/register", register);     //registers new customer
router.post("/login",login);           //validates login credentials



//googlelog
router.get("/google/callback",      //req contains an authorization response from google, typically an authorization code
    passport.authenticate("google",{
        scope:["profile","email"],
        session:false,
        failureRedirect:"http://127.0.0.1:3000/frontend/login.html",
    }),
    (req,res)=>{
        const user= req.user;

        const token=jwt.sign({
            id:user.id,
            email:user.email,
            role:user.role
        },
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    );
  
    //passport 
    res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV=="production",
        sameSite:"lax",
        maxAge:60*60*1000,
    });
    res.redirect("http://127.0.0.1:3000/frontend/customer/dashboard.html");
    }
)
 
export default router;  