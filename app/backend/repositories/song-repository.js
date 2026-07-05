const db = require('../db');

function getSongsByAlbumId(albumId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT id, title, duration, album_id, track_num
            FROM song
            WHERE album_id = ?
            ORDER BY track_num ASC
        `;
        db.query(sql, [albumId], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getSongById(id) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, title, duration, album_id, track_num FROM song WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

function postSong(song) {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO song(title, duration, album_id, track_num) VALUES (?, ?, ?, ?)`;
        db.query(sql, [song.title, song.duration, song.album_id, song.track_num], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

function putSong(song) {
    return new Promise((resolve, reject) => {
        const sql = `UPDATE song SET title = ?, duration = ?, album_id = ?, track_num = ? WHERE id = ?`;
        db.query(sql, [song.title, song.duration, song.album_id, song.track_num, song.id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

function deleteSong(id) {
    return new Promise((resolve, reject) => {
        const sql = `DELETE FROM song WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getSongsByAlbumId, getSongById, postSong, putSong, deleteSong };
