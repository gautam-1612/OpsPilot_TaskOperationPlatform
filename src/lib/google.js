import {OAuth2Client} from "google-auth-library";
import { env } from "../config/env.js";
import { AppError } from "../errors/AppError.js";

const googleAuthClient = new OAuth2Client(
    env.googleClientId,
    env.googleClientSecret,
    env.googleCallbackUrl
)

export const getGoogleAuthUrl = function(){
    return googleAuthClient.generateAuthUrl({   // generateAuthUrl() - It generates a URL that redirects the user to Google's authentication page.
        scope: ["openid", "email", "profile"],
        access_type: "online",
        prompt: "select_account",
    })
}


export const getGoogleUserFromAuthCode = async function(code){
    if(!code){
        throw new AppError(400, "Google auth code is req.")
    }



// Remember the authorization code is not the actual authentication token.

// You send that code to Google's token endpoint through getToken().

// Google responds with tokens, potentially including:
// {
//     access_token: "...",
//     refresh_token: "...",
//     scope: "...",
//     token_type: "Bearer",
//     id_token: "..."
// }

    const {tokens} = await googleAuthClient.getToken(code)
    console.log(tokens)
    if(!tokens.id_token){
        throw new AppError(401, "Google login failed, token missing.")
    }

    // userinfo received from google after token verification
    const ticketInfo = await googleAuthClient.verifyIdToken({
        idToken: tokens.id_token,
        audience:env.googleClientId
    })

    const payload = ticketInfo.getPayload();


    // payload example
//     {
//     sub: "109876543210",
//     email: "john@gmail.com",
//     email_verified: true,
//     name: "John",
//     picture: "https://...",
//     aud: "your-google-client-id",
//     iss: "https://accounts.google.com"
// }

    if(!payload.sub || !payload.email){
        throw new AppError(401, "Google login failed, invalid user profile.")
    }

    return {
        googleId: payload.sub,
        email: payload.email.toLowerCase().trim()
    }
}