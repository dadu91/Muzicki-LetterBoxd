const db = require('../db');

//GET RUTE
function getListenedByUserId(userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT listened.album_id, listened.user_id, listened.listened_at
            FROM listened_albums AS listened
            WHERE listened.user_id = ?
        `;
        db.query(sql, [userId], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
}

function getListenedByAlbumAndUser(albumId, userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT listened.album_id, listened.user_id, listened.listened_at
            FROM listened_albums AS listened
            WHERE listened.album_id = ?
            AND listened.user_id = ?
        `;
        db.query(sql, [albumId, userId], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

//POST RUTE
function postListened(albumId, userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO listened_albums(album_id, user_id)
            VALUES (?, ?)
        `;
        db.query(sql, [albumId, userId], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

//DELETE RUTE
function deleteListened(albumId, userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM listened_albums
            WHERE album_id = ?
            AND user_id = ?
        `;
        db.query(sql, [albumId, userId], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getListenedByUserId, getListenedByAlbumAndUser, postListened, deleteListened };