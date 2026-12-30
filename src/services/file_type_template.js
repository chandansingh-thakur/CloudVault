import File from "../models/file.model.js"

export const filetemplate=async (type,userId)=>{
    const files=await File.find({userId:userId,fileType:type})
    if (!files){
        return []
    }
    const copy=files.map(f=> {
        let obj=f.toObject()
        delete obj.cloudinaryUrl
        delete obj.mimeType
        delete obj.userId
        return obj
    })
    return copy
}

export const lastxdays = async(days,userId)=>{
    const sevendayago=new Date(Date.now()-days*24*60*60*1000) //Calculates exact milliseconds in 7 days
            
    const files = await File.find({ userId ,createdAt:{'$gte':sevendayago}}).sort({ createdAt: -1 }).select('-mimeType -cloudinaryUrl -userId').lean();
    return files
}