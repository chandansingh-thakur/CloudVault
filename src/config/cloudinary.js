const cloudinary = require("cloudinary").v2;

cloudinary.config();

async function testConnection() {
    try {
        const result = await cloudinary.api.ping();

        console.log("Cloudinary connected successfully!");
        console.log(result);

    } catch (error) {
        console.error("Cloudinary connection failed:", error.message);
    }
}

module.exports=testConnection