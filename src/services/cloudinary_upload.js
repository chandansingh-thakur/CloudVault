import {cloudinary} from "../config/cloudinary.js"

//cludinary upload logic
export const uploadToCloudinary = async (filePath) => {
    const result = await cloudinary.uploader.upload(filePath, {
        resource_type: "auto"
    });

    return {
        url: result.secure_url,
        public_id: result.public_id,
        resource_type: result.resource_type,
        bytes: result.bytes
    };
};

