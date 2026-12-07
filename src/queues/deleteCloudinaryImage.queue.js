import { Queue } from "bullmq"
import { bullmqConnection } from "../lib/redis.js"

const QUEUE_NAME = "cloudinary-jobs"
const DELETE_CLOUDINARY_JOB = "delete-cloudinary-image"

// ================================
// ======== BULLMQ Connection =====
// ================================

// export const bullmqConnection = {
//     host: redisUrl.hostname,
//     port: Number(redisUrl.port),
//     maxRetriesPerRequest: null,       // "Don't set a maximum number of retries per Redis request."
// }

// creating a queue named "deleteCloudinaryImageQueue"
const deleteCloudinaryImageQueue = new Queue(
    
    QUEUE_NAME, 
    
    {
        connection: bullmqConnection
    }
)

export const addDeleteCloudinaryImageJob = async function(publicId){
    
    const jobData = { publicId }           // sending as object

    // add one job to queue
    await deleteCloudinaryImageQueue.add(

        DELETE_CLOUDINARY_JOB,              // name of job
        
        jobData, 
        
        {
            attempts: 3,
            backoff: {
                type: "exponential",      // increase delay time exponentially.
                delay: 3000
            },
            removeOnComplete: true,
            removeOnFail: false
        }
    )

    console.log("hi")
}