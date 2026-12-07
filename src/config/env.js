import dotenv from "dotenv";

dotenv.config();

function checkReqEnvVaribales(key) {
    if(!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }

    return process.env[key];
}

export const env = {
    post: process.env.PORT ?? 3000,
    isProduction: process.env.NODE_ENV === "production",
    nodeEnv : process.env.NODE_ENV ?? "development",
    logLevel: process.env.LOG_LEVEL ?? "info",
    databaseUrl:  checkReqEnvVaribales("DATABASE_URL"),
    jwtAccessSecret : checkReqEnvVaribales('JWT_SECRET'),
    jwtAccessExpiresIn: checkReqEnvVaribales('JWT_ACCESS_EXPIRES_IN'),
    cloudinaryCloudName:checkReqEnvVaribales('CLOUDINARY_CLOUD_NAME'),
    cloudinaryApiKey:checkReqEnvVaribales('CLOUDINARY_API_KEY'),
    cloudinaryApiSecret:checkReqEnvVaribales('CLOUDINARY_API_SECRET'),
    redisUrl:checkReqEnvVaribales('REDIS_URL'),
    googleClientId:checkReqEnvVaribales('GOOGLE_CLIENT_ID'),
    googleClientSecret:checkReqEnvVaribales('GOOGLE_CLIENT_SECRET'),
    googleCallbackUrl:checkReqEnvVaribales('GOOOGLE_CALLBACK_URL')
};  
