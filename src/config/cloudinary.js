import {v2 as cloudinary}  from "cloudinary";
import dotenv from 'dotenv'

dotenv.config()
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

async function testConnection() {
    try {
        const result = await cloudinary.api.ping();

        console.log("Cloudinary connected successfully!");
        console.log(result);

    } catch (error) {
        console.error("Cloudinary connection failed:", error.message);
    }
}

export {cloudinary, testConnection}