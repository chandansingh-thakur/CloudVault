import express from 'express'
const router=express.Router()
import { signup } from '../controller/user_entry.js'

//adding user
console.log(1)
router.post('/signup',signup)

export default router