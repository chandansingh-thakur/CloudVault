import User_service from './src/routes/user.routes.js'

import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
const app = express();
app.use(express.json());


// Cloudinary configuration
import {testConnection} from './src/config/cloudinary.js';
testConnection()

//database connection
import connectdb from './src/config/db.js'
connectdb()

app.use('/user',User_service)

// Start server
app.listen(process.env.PORT,console.log(`Server started successfully at port ${process.env.PORT}`))
