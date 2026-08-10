const db = require('../db');

//POST RUTE
function postAlbumGenre(albumId, genreId) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO album_genre(album_id, genre_id)
            VALUES (?, ?)
        `;
        db.query(sql, [albumId, genreId], (err, result) => {
            if(err) reject(err);
            else resolve(result.affectedRows)
        })
    });  
}

module.exports = { postAlbumGenre };