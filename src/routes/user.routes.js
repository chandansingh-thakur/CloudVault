import express from 'express'
const router=express.Router()
import { signup,login,logout,update } from '../controller/user_entry.js'
import { autherize ,user_in_db} from '../middleware/autherize.js'

//adding user in database
router.post('/signup',signup)
router.post('/login',login)

router.use(autherize)
router.use(user_in_db)
router.post('/user',logout)
router.post('/update',update)

export default router