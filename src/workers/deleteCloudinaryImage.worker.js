import { Worker } from "bullmq"
import { deleteBannerImageFromCloudinary } from "../lib/cloudinary.js"
import { bullmqConnection } from "../lib/redis.js"
import { logger } from "../lib/logger.js"

const QUEUE_NAME = "cloudinary-jobs"
const DELETE_CLOUDINARY_JOB = "delete-cloudinary-image"

export const deleteCloudinaryImageWorker = new Worker(
    
    QUEUE_NAME,

    async (job) => {
        if(job.name !== DELETE_CLOUDINARY_JOB) return

        const data = job.data;

        await deleteBannerImageFromCloudinary(data.publicId)
    } ,

    {
        connection: bullmqConnection
    }
)

deleteCloudinaryImageWorker.on("completed", (job) => {
    logger.info(`cloudinary delete job completed: ${job.id}`)
})

deleteCloudinaryImageWorker.on("failed", (job, error)=> {
    logger.error( {err: error, job: job.id}, "cloudinary delete job failed" )
})

logger.info("Delete cloudinary image worker started.")
