const db = require('../db');

/**
*    getRatingsByAlbumId(albumId) — sve ocjene za jedan album 
*    getRatingByUserAndAlbum(userId, albumId) — ocjena konkretnog korisnika za konkretan album
*    postRating(albumId, userId, rating, comment) — dodaj ocjenu
*    putRating(albumId, userId, rating, comment) — izmijeni ocjenu
*    deleteRating(albumId, userId) — obriši ocjenu
*/

//GET RUTE
function getRatingsByAlbumId(albumId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album_r.user_id, users.username, album_r.rating, album_r.comment
            FROM album_rating AS album_r
            JOIN users ON album_r.user_id = users.id
            WHERE album_r.album_id = ?
        `;
        
        db.query(sql, [albumId], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getRatingByAlbumAndUser(albumId, userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album_r.user_id, users.username, album_r.rating, album_r.comment
            FROM album_rating AS album_r
            JOIN users ON album_r.user_id = users.id
            WHERE album_r.user_id = ?
            AND album_r.album_id = ?
        `;

        db.query(sql, [userId, albumId], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

//POST RUTE
function postRating(albumRating) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO album_rating(album_id, user_id, rating, comment)
            VALUES (?, ?, ?, ?)
        `;

        db.query(sql, [albumRating.albumId, albumRating.userId, albumRating.rating, albumRating.comment], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows); //affectedRows jer tabela nema autoincrement
        });
    });
}

//PUT RUTE
function putRating(albumRating) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE album_rating 
            SET rating = ?, comment = ?
            WHERE album_id = ?
            AND user_id = ?
         `

        db.query(sql, [albumRating.rating, albumRating.comment, albumRating.albumId, albumRating.userId], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

//DELETE RUTE
function deleteRating(albumId, userId) {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM album_rating
            WHERE album_id = ?
            AND user_id = ?
         `

        db.query(sql, [albumId, userId], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
} 

module.exports = { getRatingsByAlbumId, getRatingByAlbumAndUser, postRating, putRating, deleteRating }