import express from 'express'
import File from '../models/file.model.js'
import path from 'path'
import User from '../models/user.model.js'
import { filetemplate,lastxdays } from '../services/file_type_template.js'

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


//getting all type of files
export const getallFiles = async (req, res) => {
    try {
        const userId=req.user.id;
        let allfiles=await File.find({userId})
        if (!allfiles){
            return res.status(404).send({success:false,message:`No files found`})
        }
        const copy=allfiles.map(e => {
            let file=e.toObject()
            delete file.userId
            delete file.mimeType
            delete file.cloudinaryUrl
            return file
        });
        return res.status(200).send({
            success:true,
            length:allfiles.length,
            files:copy
        })

    } catch (error) {
        console.error('Get files error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch files'
        });
    }
};

//now next onwards different type of files
export const getimages =async (req,res)=>{
    try{
        const files= await filetemplate('image',req.user.id)
        if (files.length===0){
            return res.status(404).send({success:false,message:'No image found'})
        }
        return res.status(200).send({message:true,files})

    } catch (error) {
        console.error('Get files error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch files'
        });
    }
}

export const getpdfs =async (req,res)=>{
    try{
        const files= await filetemplate('pdf',req.user.id)
        if (files.length===0){
            return res.status(404).send({success:false,message:'No pdf found'})
        }
        return res.status(200).send({message:true,files})

    } catch (error) {
        console.error('Get files error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch files'
        });
    }
}

export const getdocuments =async (req,res)=>{
    try{
        const files= await filetemplate('document',req.user.id)
        if (files.length===0){
            return res.status(404).send({success:false,message:'No document found'})
        }
        return res.status(200).send({message:true,files})

    } catch (error) {
        console.error('Get files error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch files'
        });
    }
}

export const gettexts =async (req,res)=>{
    try{
        const files= await filetemplate('texts',req.user.id)
        if (files.length===0){
            return res.status(404).send({success:false,message:'No texts found'})
        }
        return res.status(200).send({message:true,files})

    } catch (error) {
        console.error('Get files error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch files'
        });
    }
}

export const getothers =async (req,res)=>{
    try{
        const files= await filetemplate('others',req.user.id)
        if (files.length===0){
            return res.status(404).send({success:false,message:'No others found'})
        }
        return res.status(200).send({message:true,files})

    } catch (error) {
        console.error('Get files error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch files'
        });
    }
}

export const getremainedmemeory =async (req,res)=>{
    try{
        const user = await  User.findOne({_id:req.user.id})
        if (!user){
            return res.status(404).send({success:false,message:'no user found .'})
        }
        return res.status(200).send({success:true,message:`Your remaining space is ${user.allotted_space-user.used_space} MB.`})
    }catch(err){
        return res.status(500).send({success:false,message:'cannot get memeory'})
    }
}

export const lastxfiles =async (req,res)=>{
    try{
        const x= Number(req.params.x)
        if (!Number.isInteger(x) || x <= 0) {
        return res.status(400).send({
            success: false,
            message: 'Please provide a valid positive number of files.',
        });
        }
        const files = await File.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(x).select('-mimeType -cloudinaryUrl -userId').lean();
        if (!files){
            return res.status(404).send({success:false,message:'No files found.'})
        }
        return res.status(200).send({success:true,message:`Your last ${x} uploaded files `,files})
    }catch(err){
        return res.status(500).send({success:false,message:'cannot get files'})
    }
}

export const oneweekfile =async (req,res)=>{
    try{
        const files =await  lastxdays(7,req.user.id)
        console.log(files)
        if (!files){
            return res.status(404).send({success:false,message:'No files found.'})
        }
        return res.status(200).send({success:true,message:`Your last 1 week uploaded files `,files})
    }catch(err){
        return res.status(500).send({success:false,message:'cannot get files'})
    }
}

export const onemonthfile =async (req,res)=>{
    try{
        const files = await lastxdays(30,req.user.id)
        if (!files){
            return res.status(404).send({success:false,message:'No files found.'})
        }
        return res.status(200).send({success:true,message:`Your last 30 days uploaded files `,files})
    }catch(err){
        return res.status(500).send({success:false,message:'cannot get files'})
    }
}

export const change_name = async (req,res)=>{
    const details = req.body;
    if ((!details.publicId || !details.id) && !details.fileName){
        return res.status(400).send({success:false,message:`Enter publicId or filesid and fileName`})
    }
    if (details.publicId){
        var file=await File.findOne({publicId:details.publicId}).select('-mimeType -cloudinaryUrl -UserId')
    }else{
        var file=await File.findOne({_id:details.id}).select('-mimeType','-cloudinaryUrl', '-UserId')
    }
    if (!file){
        return res.status(404).send({success:false,message:`No file found by this publicId fileid`})
    }
    const ext=file.fileName.split('.').at(-1)
    file.fileName=`${details.fileName}.${ext}`
    await file.save()
    return res.status(200).send({success:true,message:'Filename is updated',file})
}

export const deletefile = async (req,res)=>{
    const _id=req.params.id
    let del_file =await File.findOneAndDelete({_id})
    if (!del_file){
        return res.status(404).send({success:false,message:'cannot delete file does not exist'})
    }
    return res.status(200).send({success:true,message:'file is been deleted'})
}