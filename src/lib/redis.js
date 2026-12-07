import Redis from "ioredis";
import { env } from "../config/env.js";


export const redis = new Redis(env.redisUrl);

const redisUrl = new URL(env.redisUrl);

export const bullmqConnection = {
    host: redisUrl.hostname,
    port: Number(redisUrl.port),
    maxRetriesPerRequest: null,       // "Don't set a maximum number of retries per Redis request."
}

// Value	Meaning
// 3	    Maximum 3 retries
// 1	    Maximum 1 retry
// null	    No finite retry limit

