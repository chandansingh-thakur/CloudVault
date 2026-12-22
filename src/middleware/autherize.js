import jwt from 'jsonwebtoken'
export const autherize=(req,res,next)=>{
    try{
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).send({message:'provide tokens in header'})
        }
        const token=authHeader.split(" ")[1]
        if (!token) {
            return res.status(401).json({ error: "Empty bearer token" });
        }
        const details = jwt.verify(token,process.env.jwt_secret)
        req.user=details
        next()
    }catch(err){next(err)}
}