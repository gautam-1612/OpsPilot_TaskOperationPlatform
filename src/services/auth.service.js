import { AppError } from "../errors/AppError.js"
import { find_user_by_email, create_user, find_user_by_email_with_password, find_user_by_googleId, link_googleId_to_user } from "../repositories/user.repository.js";
import bcrypt from 'bcrypt'
import { signAccessToken } from "../lib/jwt.js";
import { logger } from "../lib/logger.js";
import { getGoogleAuthUrl, getGoogleUserFromAuthCode } from "../lib/google.js";

export const registerUser = async function(email, password) {

    if(password.length < 6){
        throw new AppError(400, 'Password must be atleast 6 chars.')
    }

    const normalizeEmail = email.toLowerCase().trim();

    // check if already this email is present in DB.

    const existingUser = await find_user_by_email(normalizeEmail);
    if(existingUser){
        throw new AppError(400, 'Email already exists.')
    }

    const passwordHash = await bcrypt.hash(password, 10);

    return await create_user(normalizeEmail, passwordHash);
}

export const loginUser = async function(email, password) {

    if(password.length < 6){
        throw new AppError(400, 'Password must be atleast 6 chars.')
    }

    const noramlizeEmail = email.toLowerCase().trim();

    const existingUser = await find_user_by_email_with_password(noramlizeEmail)

    if(!existingUser) {
        throw new AppError(401, 'Invalid email or password')
    }

    const isPasswordValid = await bcrypt.compare(password, existingUser.password_hash)
    if(!isPasswordValid){
        throw new AppError(401, 'Invalid email or password')
    }

    const accessToken = signAccessToken({
        userId: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
    })

    logger.info(`user loggedin : ${email}`)

    return accessToken; 
    
}

//google 

export const startGoogleLogin = function(){
    return getGoogleAuthUrl();
}

export const createAccessTokenForUser = function(user){
    return signAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role
    })
}


export const loginWithGoogle = async function(code) {
    if(!code){
        throw new AppError(401,"Google code for authentication missing.")
    }
    const googleProfile = await getGoogleUserFromAuthCode(code);

    let user = await find_user_by_googleId(googleProfile.googleId)

    if(!user){
        // user corresponding to googleId doesn't exist
        // checking if email exists
        user = await find_user_by_email(googleProfile.email)

        if(user){
            // link googleId with this user account
            user = await link_googleId_to_user(user.id, googleProfile.googleId)
        }
        else{
            // if user is not present make a new user entry
            user = await create_google_user(googleProfile.email, googleProfile.googleId)
        }
    }

    const accessToken = createAccessTokenForUser(user)
    
    return accessToken;
    
}