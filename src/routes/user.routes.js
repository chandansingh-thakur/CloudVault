import express from 'express'
const router=express.Router()
import { signup,login } from '../controller/user_entry.js'
import { autherize } from '../middleware/autherize.js'

//adding user in database
router.post('/signup',signup)
router.post('/login',login)


export default router