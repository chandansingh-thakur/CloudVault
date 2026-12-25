import {uploadToCloudinary} from '../services/cloudinary_upload.js'
import User from '../models/user.model.js'
import fs from 'fs/promises'
export const cloud_upload=async (req,res,next)=>{
    try{
        //getting the file or files
        let files=[]
        if (req.file){
            files=[req.file]
        }
        else if (req.files){
            files=req.files
        }else{
            return res.status(400).send({
                success:false,
                message:'No files been uploaded'
                
            })}
        //checking whether givenfiles size are greater than remained space
        const user = await User.findOne({email:req.user.email})
        if (!user){
            return res.status(404).send({message:`No user found`})
        }
        
        // uploading files on cloudinary getting required details and sttaching them in request so that we can use for uploading on database
        let size=0
        const uploadfiles=[]
        for(let file of files){
            size+=file.size
            const result=await uploadToCloudinary(file.path)
            uploadfiles.push({
                originalName: file.originalname,
                mimetype:file.mimetype,
                url: result.url,
                public_id: result.public_id,
                resource_type: result.resource_type,
                fileSize: result.bytes
            });
        size=size/(1024*1024)
        if (size>(user.allotted_space-user.used_space)){
            return res.status(400).send(
                {success:false,
                message:`You have only ${user.allotted_space-user.used_space}MB left space but your files are ${size}MB`})
        }
        req.uploadedfiles=uploadfiles
        req.filessize=size
        }
        next()
    }catch(err){
        next(err);
    }
    finally{
        //after uploading files now deleting them
        const files = req.file ? [req.file] : (req.files||[])
        await Promise.all(
            files.map(f=>fs.unlink(f.path).catch(() => {})))

    }

} 