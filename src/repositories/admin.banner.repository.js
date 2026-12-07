import {pool} from "../lib/db.js"

export const createAdminBanner = async function(imageUrl, cloudinaryPublicId){
    const result = await pool.query(`
        INSERT INTO banners (image_url, cloudinary_public_id)
        VALUES ($1, $2)
        RETURNING id, image_url, cloudinary_public_id, created_at, updated_at;
        `, [imageUrl, cloudinaryPublicId])

    return result.rows[0] ?? null
}

export const fetchAdminBanners = async function(){
    const result = await pool.query(`
        SELECT *
        FROM banners 
        `)
    
        return result.rows ?? null;
}

export const deleteAdminBannerRepository = async function(bannerId){
    const result = await pool.query(`
        DELETE FROM banners
        WHERE id = $1
        RETURNING cloudinary_public_id
        `, [bannerId])

    return result.rows[0]?.cloudinary_public_id ?? null;
}