import express from 'express'
const router=express.Router()
import upload from '../middleware/file_upload.js'
import { cloud_upload } from '../middleware/cloud_upload.js'
import { autherize } from '../middleware/autherize.js'
import { file_upload ,getallFiles} from '../controller/file_handel.js'

//write logic of request
router.use(autherize)
router.post('/single',upload.single("file"),cloud_upload,file_upload)
router.post('/multiple',upload.array("files"),cloud_upload,file_upload)
router.get('/',getallFiles)

export default router