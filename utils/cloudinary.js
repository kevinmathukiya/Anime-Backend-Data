import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (url, folder = "anime") => {
    if (!url) return null;
    try {
        const result = await cloudinary.uploader.upload(url, { folder });
        return result.secure_url;
    } catch (err) {
        console.error("Cloudinary upload error:", err.message);
        return null;
    }
};
