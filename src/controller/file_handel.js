import express from 'express'
import File from '../models/file.model.js'
import path from 'path'
import User from '../models/user.model.js'

//finally uploading files on database 
export const file_upload= async (req,res)=>{
    try{
        const user=req.user
        const uploadedfiles=req.uploadedfiles
        const filesize=req.filessize
        
        //prapring for database upload
        const userId=user.id
        let file_summary=[]

        for(let e of uploadedfiles) {
            const fileName = e.originalName
            const mimeType=e.mimetype
            let fileType = "other";

            if (mimeType === "application/pdf") {
                fileType = "pdf";
            }
            else if (mimeType.startsWith("image/")) {
                fileType = "image";
            }
            else if (
                mimeType.includes("word") ||
                mimeType.includes("document")
            ) {
                fileType = "document";
            }
            else if (mimeType.startsWith("text/")) {
                fileType = "texts";
            }
            const fileSize=e.fileSize/(1024*1024)
            const publicId=e.public_id
            const cloudinaryUrl = e.url
            const file = await File.create({
                userId,fileName,fileSize,fileType,mimeType,cloudinaryUrl,publicId
            })

            file_summary.push({ id: file._id,
                fileName: file.fileName,
                fileType: file.fileType,
                url: file.cloudinaryUrl,
                fileSize: file.fileSize})
        };
        const db_user=await User.findOne({email:user.email})
        if (!db_user){
            return res.status(404).send({success:false,message:`User not found`})
        }
        db_user.used_space+=filesize
        await db_user.save()
        return res.status(201).send({
            success:true,
            files:file_summary
        })

    }catch(err){
        res.status(500).send({success:false,message:`Internal server error`})
    }
}