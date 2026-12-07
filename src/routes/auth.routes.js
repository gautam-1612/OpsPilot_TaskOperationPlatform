import {Router} from 'express';
import validator from 'validator';
import { loginUser, loginWithGoogle, registerUser, startGoogleLogin } from '../services/auth.service.js';
import { AppError } from '../errors/AppError.js';
import { authenticate } from '../middlewares/auth.js';
import { tryCatch } from 'bullmq';

export const authRouter = Router();

authRouter.post('/register', async(req, res, next) => {
    try{
        const {email, password} = req.body;

        if (!email || !password) {
            throw new AppError(400, "Email or password is required");
        }

        if (!validator.isEmail(email)) {
            throw new AppError(400, 'Enter a valid email address.');
        }
        
        const result = await registerUser(email, password);
        
        res.status(201).json({
            success: true,
            message: "Registartion successfull. Please login to continue.",
            meta_data: result
        })
        
    }catch(error){
        next(error)
    }
})

authRouter.post('/login', async(req, res, next) => {
    try {
        const {email, password} = req.body;

        if (!validator.isEmail(email)) {
            throw new AppError(400, 'Enter a valid email address.');
        }

        const accessToken = await loginUser(email, password);

        res.status(200).json({
            success: true,
            data: accessToken
        })


    }catch(error){
        next(error)
    }
})

authRouter.get('/me', authenticate, (req, res, next) => {
    res.status(200).json({success: true});
})


// /api/auth/google

authRouter.get('/google', (req, res, next) => {
    const googleAuthUrl = startGoogleLogin();
    res.redirect(googleAuthUrl);
})

authRouter.get('/google/callback', async(req, res, next) => {
    try {
        const code = req.query.code;
        const accessToken = await loginWithGoogle(code)

        res.status(200).json({
            success: true,
            data: {accessToken}
        })
        
    } catch (error) {
        next(error)
    }
})