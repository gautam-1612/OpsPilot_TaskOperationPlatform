// Express application setup

import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { apiRouter } from "./routes/index.js";

export const createApp = function() {
    const app = express()

    // Cross-Origin Resource Sharing.
    app.use(cors())

    // app.use(express.json()) is middleware in Express that parses incoming JSON request bodies and makes the parsed data available through req.body.
    app.use(express.json())

    // registers built-in Express middleware that parses incoming request bodies sent with the application/x-www-form-urlencoded content type—the default format used by standard HTML <form> submissions. It converts those key-value pairs into a JavaScript object on req.body.
    app.use(express.urlencoded({ extended: true }))

    app.use('/api', apiRouter)
    
    app.use(notFound)

    app.use(errorHandler)

    return app;
}
