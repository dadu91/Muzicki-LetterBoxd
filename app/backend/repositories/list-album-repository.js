const db = require('../db');

//GET RUTE
function getAlbumsByListId(listId) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT list_album.list_id, list_album.album_id, album.title, artist.name AS artist_name
            FROM list_album
            JOIN album ON list_album.album_id = album.id
            JOIN artist ON album.artist_id = artist.id
            WHERE list_album.list_id = ?
        `;

        db.query(sql, [listId], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

//POST RUTE
function postAlbumToList(listId, albumId) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO list_album(list_id, album_id)
            VALUES (?, ?)
        `;

        db.query(sql, [listId, albumId], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

//DELETE RUTE
function deleteAlbumFromList(listId, albumId) {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM list_album
            WHERE list_id = ?
            AND album_id = ?
        `;

        db.query(sql, [listId, albumId], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getAlbumsByListId, postAlbumToList, deleteAlbumFromList }