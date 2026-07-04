const db = require('../db');

// GET RUTE
function getAllAlbums() {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, artist.name AS artist_name
            FROM album
            JOIN artist ON album.artist_id = artist.id
        `;
        
        db.query(sql, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
}

function getAlbumByTitle(title) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, artist.name as artist_name
            FROM album
            JOIN artist ON album.artist_id = artist.id
            WHERE album.title LIKE ?
        `;

        db.query(sql, [`%${title}%`], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
}

function getAlbumById(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, artist.name as artist_name
            FROM album
            JOIN artist ON album.artist_id = artist.id
            WHERE album.id = ?
        `;

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

function getAlbumsByGenre(genre) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, artist.name as artist_name
            FROM album
            JOIN artist ON album.artist_id = artist.id
            JOIN album_genre ON album.id = album_genre.album_id
            JOIN genre ON genre.id = album_genre.genre_id
            WHERE genre.name = ?
        `

        db.query(sql, [genre], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
}

function getAlbumsSorted(order, sort) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, artist.name as artist_name
            FROM album
            JOIN artist ON album.artist_id = artist.id
            ORDER BY ${order} ${sort}
        `

        db.query(sql, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
}

// POST RUTE
function postAlbum(album) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO album(artist_id, title, release_year, album_cover) 
            VALUES (?, ?, ?, ?)
        `

        db.query(sql, [album.artist_id, album.title, album.release_year, album.album_cover], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

//PUT RUTE
function putAlbum(album) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE album SET title = ?, release_year = ?, album_cover = ?, artist_id = ?
            WHERE id = ?
        `

        db.query(sql, [album.title, album.release_year, album.album_cover, album.artist_id, album.id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

//DELETE RUTE
function deleteAlbum(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM album 
            WHERE id = ?
        `

        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getAllAlbums, getAlbumByTitle, getAlbumById, getAlbumsByGenre, getAlbumsSorted, postAlbum, putAlbum, deleteAlbum };