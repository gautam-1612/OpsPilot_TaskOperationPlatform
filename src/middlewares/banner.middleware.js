import multer from "multer";
import { AppError } from "../errors/AppError.js";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const uploadBannerImage = multer({
    storage: multer.memoryStorage(),     // stores image to RAM as buffer

    limits: { fileSize: MAX_FILE_SIZE },

    fileFilter: (req, file, cb) => {
        if(file.mimetype !== "image/jpeg"){
            cb(new AppError(400, "only images are allowed to upload."))
            return;
        }

        cb(null, true);
    }
})

export const uploadSingleBannerImage = uploadBannerImage.single("image");

// If that stores to RAM, where is the memory address ?

// Multer attaches a JavaScript Buffer object onto req.file.buffer. In JavaScript/Node.js, 
// you don't deal with raw RAM addresses like 0x7fff...  req.file.buffer is the reference/handle that points to those bytes in memory, 
// and passing req.file.buffer to a function passes that reference along.