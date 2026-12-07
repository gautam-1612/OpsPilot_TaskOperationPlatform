import {pool} from "../lib/db.js"
import { find_user_by_email } from "../repositories/user.repository.js";
import { AppError } from "../errors/AppError.js"

const promotion = async function(){
    const email = process.argv[2].trim().toLowerCase();

    const data = await find_user_by_email(email)

    if(!data) {
        throw new AppError(404, `${email} not found in DB`)
    }

    const result = await pool.query(`
        UPDATE users
        SET role = 'admin'
        WHERE email = $1
        RETURNING role, email
        `, [email])
    
    if(result.rows[0]){
        console.log(result.rows[0]);
    }

    else{
        throw new AppError(400, `Unable to promote ${email} to admin.`)
    }
    
}

promotion();