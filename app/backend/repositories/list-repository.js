const db = require('../db');

//GET RUTE
function getListById(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT lists.id, lists.user_id, lists.title, lists.description
            FROM lists
            WHERE lists.id = ?
        `;

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

function getListsByUserId(userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT lists.id, lists.user_id, lists.title, lists.description
            FROM lists
            WHERE lists.user_id = ?
        `;

        db.query(sql, [userId], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getListsByTitle(title) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT lists.id, lists.user_id, lists.title, lists.description
            FROM lists
            WHERE title LIKE ?
        `;

        db.query(sql, [`%${title}%`], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

//POST RUTE
function postList(list) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO lists(user_id, title, description)
            VALUES (?, ?, ?)
        `;

        db.query(sql, [list.user_id, list.title, list.description], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

//PUT RUTE
function putList(list) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE lists
            SET title = ?, description = ?
            WHERE id = ?
        `;

        db.query(sql, [list.title, list.description, list.id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

// DELETE RUTE
function deleteList(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM lists
            WHERE lists.id = ?
        `;

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getListById, getListsByUserId, getListsByTitle, postList, putList, deleteList }