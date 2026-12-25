import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from "url";
import { randomUUID } from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to uploads folder
const uploadDir = path.join(__dirname, "../uploads");

// Create folder if it doesn't exist
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const allowed_types=['.jpg','.png','.pdf','.ppt','.docx','.csv','.txt']

//defining storage
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,uploadDir)
    },
    filename:(req,file,cb)=>{
        const extname=path.extname(file.originalname).toLowerCase()
        cb(null, `${randomUUID()}${extname}`)
    }
})

//multer instance
const upload = multer({
    storage,
    fileFilter:(req,file,cb)=>{
        
        const extname = path.extname(file.originalname).toLowerCase()
        if (!allowed_types.includes(extname)){
            return cb(new Error('THe file should be .jpg .png .pdf .ppt .docx .csv .txt'))
        }cb(null,true)
    },
    limits:{
        files:3,
        fileSize: 10 * 1024 * 1024
    }
})

export default upload