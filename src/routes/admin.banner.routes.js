import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { requireAdmin } from "../middlewares/admin.js";
import { uploadSingleBannerImage } from "../middlewares/banner.middleware.js";
import { createAdminBannerService, deleteAdminBannerService, fetchAdminBannersService } from "../services/admin.banner.services.js";
import { AppError } from "../errors/AppError.js";

export const adminBannerRouter = Router();

adminBannerRouter.use(authenticate, requireAdmin);

adminBannerRouter.post("/", uploadSingleBannerImage, async (req, res, next) => {
    try{

        const banner = await createAdminBannerService(req.file)

        res.status(201).json({
            success: true,
            data: {banner}
        })

    }catch(error){
        next(error)
    }
})

adminBannerRouter.get('/', async(req, res, next) => {
    try {
        const banners = await fetchAdminBannersService();

        res.status(200).json({
            success : true,
            banner: banners
        })
    } catch (error) {
        next(error)
    }
})

adminBannerRouter.delete("/:bannerId", async(req, res, next) => {
    try {
        const bannerId = req.params.bannerId

        await deleteAdminBannerService(bannerId);

        res.status(200).json({
            success: true,
            message : `image deleted ${bannerId}`
        })

    } catch (error) {
        next(error)
    }
})