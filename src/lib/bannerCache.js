import { redis } from "./redis.js";

const ADMIN_BANNER_CACHE_KEY = "admin:banners";
const ADMIN_BANNER_CACHE_TTL = 60;

export const getBannersFromCache = async function(){
    const cachedData = await redis.get(ADMIN_BANNER_CACHE_KEY);

    if(!cachedData) return null;

    return JSON.parse(cachedData)
}

export const setBannersCache = async function(banners){
    await redis.set(ADMIN_BANNER_CACHE_KEY, JSON.stringify(banners), "EX", ADMIN_BANNER_CACHE_TTL)
}

export const clearBannersCache = async function() {
    await redis.del(ADMIN_BANNER_CACHE_KEY)
}