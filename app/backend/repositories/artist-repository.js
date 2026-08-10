const db = require('../db');

function getAllArtists() {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name, description, picture FROM artist`;
        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getArtistById(id) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name, description, picture FROM artist WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

function getArtistByName(name) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name, description, picture FROM artist WHERE name LIKE ?`;
        db.query(sql, [`%${name}%`], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getArtistByExactName(name) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name, description, picture FROM artist WHERE name = ?`;
        db.query(sql, [name], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function postArtist(artist) {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO artist(name, description, picture) VALUES (?, ?, ?)`;
        db.query(sql, [artist.name, artist.description, artist.picture], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

function putArtist(artist) {
    return new Promise((resolve, reject) => {
        const sql = `UPDATE artist SET name = ?, description = ?, picture = ? WHERE id = ?`;
        db.query(sql, [artist.name, artist.description, artist.picture, artist.id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

function deleteArtist(id) {
    return new Promise((resolve, reject) => {
        const sql = `DELETE FROM artist WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getAllArtists, getArtistById, getArtistByName, getArtistByExactName, postArtist, putArtist, deleteArtist };
