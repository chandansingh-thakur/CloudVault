require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());

// Cloudinary configuration
const testConnection = require('./src/config/cloudinary');
testConnection()

//database connection
const connectdb=require('./src/config/db')
connectdb()

// Start server
app.listen(process.env.PORT,(err)=>{
    if (err){
        console.log(err)
    }else{
        console.log(`Server started successfully at port ${process.env.PORT}`)
    }
})
