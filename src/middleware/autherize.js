import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'
export const autherize=async (req,res,next)=>{
    try{
        const authHeader=await req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).send({message:'provide tokens in header'})
        }
        const token=await authHeader.split(" ")[1]
        if (!token) {
            return res.status(401).json({ error: "Empty bearer token" });
        }
        const details =  jwt.verify(token,process.env.jwt_secret)
        req.user=details
        next()
    }catch(err){next(err)}
}
export const user_in_db =async (req,res,next)=>{
    try{
        const email=req.user.email;
        let user=await User.findOne({email})
        if (!user){
            return res.status(404).send({success:false,message:`either you are using token after deleting from db.`})
        }
        next()
    }catch(err){next(err)}
}
export const middleware_err=(err,req,res,next)=>{
    res.status(500).send('There is an internal server error try again later')
}