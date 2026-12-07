import { AppError } from "../errors/AppError.js";
import { clearBannersCache, getBannersFromCache, setBannersCache } from "../lib/bannerCache.js";
import { uploadBannerImageToCloudinary } from "../lib/cloudinary.js";
import { addDeleteCloudinaryImageJob } from "../queues/deleteCloudinaryImage.queue.js";
import { createAdminBanner, deleteAdminBannerRepository, fetchAdminBanners } from "../repositories/admin.banner.repository.js";

export const createAdminBannerService = async function(file){
    if(!file){
        throw new AppError(400, "No file provided for banner image upload");
    }

    if(!file.buffer) {
        throw new AppError(400, "File buffer is missing. Ensure the file is uploaded correctly.");
    }

    const { secureUrl, publicId } = await uploadBannerImageToCloudinary(file.buffer, { folder: "nodejs-capstone-project" });

    if(!secureUrl || !publicId){
        throw new AppError(400, "Failed to upload banner image to Cloudinary");
    }

    const banner = await createAdminBanner(secureUrl, publicId)

    // clearing cache form redis keys
    await clearBannersCache();

    return banner;
}


export const fetchAdminBannersService = async function() {
    
    const getCachedBanners = await getBannersFromCache();

    if(getCachedBanners){
        logger.info("getCachedBanners hit")
        return getCachedBanners;
    }
    
    const banners = await fetchAdminBanners();

    await setBannersCache(banners);

    return banners;
}

export const deleteAdminBannerService = async function(bannerId){

    const publicId = await deleteAdminBannerRepository(bannerId);

    if(!publicId){
        throw new AppError(404, "BannerId not found");
    }
    
    await clearBannersCache();

    // adding job in bullmq queue
    console.log("hello")

    await addDeleteCloudinaryImageJob(publicId)
}