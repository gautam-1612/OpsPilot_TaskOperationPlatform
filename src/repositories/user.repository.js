import { pool } from "../lib/db.js";
import { logger } from "../lib/logger.js";

export const find_user_by_email = async function(email){
    const result = await pool.query(
        "SELECT id, email, role, created_at FROM users WHERE email = $1", [email]
    )

    return result.rows[0] ?? null;
}

export const create_user = async function(email, password_hash) {
    const result = await pool.query(`
        INSERT INTO users (email, password_hash) VALUES ($1, $2)
        RETURNING id, email, role, created_at
        `, [email, password_hash])

    logger.info(`User created: ${email} `)

    return result.rows[0];
}

export const find_user_by_email_with_password = async function (email){
    const result = await pool.query(`
        SELECT id, email, role, created_at, password_hash FROM users 
        WHERE email = $1
        `, [email])

    return result.rows[0] ?? null;
}


// google
export const find_user_by_googleId = async function(googleId){
    const result = await pool.query(`
        SELECT id, email, role, created_at 
        FROM users
        WHERE google_id = $1;
        `,[googleId])

    return result.rows[0] ?? null;
}

export const link_googleId_to_user = async function(id, googleId){
    const result = await pool.query(`
        UPDATE users
        SET google_id = $1,
        updated_at = NOW()
        WHERE id = $2
        RETURNING *;
        `, [googleId, id])

    return result.rows[0] ?? null;
}

export const create_google_user = async function(email, googleId){
    const result = await pool.query(`
        INSERT INTO users (email, googleId, role, updated_at, created_at)
        values ($1, $2, "user", NOW(), NOW())
        `, [email, googleId])

    return result.rows[0] ?? null;
}