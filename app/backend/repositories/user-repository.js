const db = require('../db');

//GET RUTE
function getUserById(id) {
    return new Promise((resolve, reject) => {
        const sql =`
            SELECT users.id, users.username, users.email
            FROM users
            WHERE users.id = ?
        `

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0])
        });
    });
}

function getUserByIdWithPassword(id) {
    return new Promise((resolve, reject) => {
        const sql =`
            SELECT users.id, users.username, users.email, users.password
            FROM users
            WHERE users.id = ?
        `

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0])
        });
    });
}

function getUserByUsername(username) {
    return new Promise((resolve, reject) => {
        const sql =`
            SELECT users.id, users.username, users.email
            FROM users
            WHERE users.username = ?
        `

        db.query(sql, [username], (err, result) => {
            if (err) reject(err);
            else resolve(result[0])
        });
    });
}

function getUserByUsernameWithPassword(username) {
    return new Promise((resolve, reject) => {
        const sql =`
            SELECT users.id, users.username, users.email, users.password, users.role
            FROM users
            WHERE users.username = ?
        `

        db.query(sql, [username], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

function getUserByEmail(email) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT users.id, users.username, users.email
            FROM users
            WHERE users.email = ?
        `

        db.query(sql, [email], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

//JAVNE RUTE / POST (register, login)
function registerUser(user) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO users(username, email, password, role) 
            VALUES (?, ?, ?, ?)
        `

        db.query(sql, [user.username, user.email, user.password, user.role], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

// PUT RUTE
function putUser(user) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE users 
            SET username = ?, email = ?, password = ?
            WHERE id = ?
        `

        db.query(sql, [user.username, user.email, user.password, user.id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

//DELTE RUTE
function deleteUser(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM users
            WHERE id = ?
        `

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getUserById, getUserByIdWithPassword, getUserByUsername, getUserByUsernameWithPassword, getUserByEmail, registerUser, putUser, deleteUser }