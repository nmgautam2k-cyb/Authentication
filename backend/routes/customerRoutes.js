import express  from "express";
import {authMiddleware} from "../middleware/authMiddleware.js";
import {roleMiddleware} from "../middleware/roleMiddleware.js";

const customerRoutes = express.Router();
customerRoutes.get("/dashboard",
    authMiddleware,
    roleMiddleware("customer"),
    (req,res)=>{
        res.status(200).json({
            user:{
                id:req.user.id,
                email:req.user.email,
                role:req.user.role
            }
        });
    }
);

export default customerRoutes;