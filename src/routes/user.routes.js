import express from 'express'
const router=express.Router()
import { signup,login,logout,update } from '../controller/user_entry.js'
import { autherize } from '../middleware/autherize.js'

//adding user in database
router.post('/signup',signup)
router.post('/login',login)

router.use(autherize)
router.post('/logout',logout)
router.post('/update',update)

export default router