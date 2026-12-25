import User_service from './src/routes/user.routes.js'
import { middleware_err } from './src/middleware/autherize.js'
import file_service from './src/routes/files.routes.js'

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

//user routes
app.use('/user',User_service)
//file routes
app.use('/files',file_service)

//error handlers
app.use((req, res) => {
  res.status(404).json({success: false,message: `Route ${req.method} ${req.originalUrl} not found`});
});

app.use(middleware_err)
// Start server
app.listen(process.env.PORT,console.log(`Server started successfully at port ${process.env.PORT}`))
