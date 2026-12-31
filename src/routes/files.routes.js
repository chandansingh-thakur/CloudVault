import express from 'express'
const router=express.Router()
import upload from '../middleware/file_upload.js'
import { cloud_upload } from '../middleware/cloud_upload.js'
import { autherize, user_in_db } from '../middleware/autherize.js'
import { file_upload ,onemonthfile,deletefile,oneweekfile,getallFiles,getimages,getdocuments,getothers,gettexts,getpdfs,getremainedmemeory,lastxfiles,change_name} from '../controller/file_handel.js'

//write logic of request
router.use(autherize)
router.use(user_in_db)
router.post('/single',upload.single("file"),cloud_upload,file_upload)
router.post('/multiple',upload.array("files"),cloud_upload,file_upload)
router.get('/',getallFiles)
router.get('/images',getimages)
router.get('/pdfs',getpdfs)
router.get('/documents',getdocuments)
router.get('/others',getothers)
router.get('/texts',gettexts)
router.get('/memory',getremainedmemeory)
//last x files
router.get('/last/:x',lastxfiles)
//one week files
router.get('/oneweek',oneweekfile)
//last one month files
router.get('/onemonth',onemonthfile)
//renaming 
router.post('/change_file_name',change_name)
// deleting files operations
router.delete('/:id',deletefile)
export default router