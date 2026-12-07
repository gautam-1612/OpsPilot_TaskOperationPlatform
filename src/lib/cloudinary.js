import {v2 as cloudinary} from "cloudinary";

export const cloudinaryConnect = async function(){

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if(!cloudName || !apiKey || !apiSecret){
        throw new Error("Cloudinary was not configured properly");
    }

    cloudinary.config({
        cloud_name : cloudName,
        api_key : apiKey,
        api_secret : apiSecret
    });


}


// buffer - raw image bytes  eg. <Buffer 89 50 4e 47 0d 0a 1a 0a 00 00 00 0d 49 48 44 52 00 00 01 2c ... 48210 more bytes>
export const uploadBannerImageToCloudinary = async function(buffer, options){

    await cloudinaryConnect();

    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({
                resource_type: "image",
                folder: options?.folder,
            },
            (error, result) => {
                if(error){
                    reject(error);
                } else {
                    resolve({
                        secureUrl: result?.secure_url ?? "",       // The full https:// link where the uploaded image lives on Cloudinary's CDN (so browsers can load it).
                        publicId: result?.public_id ?? "",         // Cloudinary's unique identifier/name for that file inside your Cloudinary account—usually without the file extension (like .jpg). If you passed folder: "banners", it often looks like "banners/abc123xyz"
                    });
                }
            })   

        // sending raw image bytes to cloudinary.
        uploadStream.end(buffer);
    })

}


export const deleteBannerImageFromCloudinary = async function(publicId){

    await cloudinaryConnect();

    const result = await cloudinary.uploader.destroy(publicId);
    
    console.log(`${publicId} destroyed.`);
    
}