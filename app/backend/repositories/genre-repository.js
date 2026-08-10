const db = require('../db');

function getAllGenres() {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name FROM genre`;
        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getGenreById(id) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name FROM genre WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result[0]);
        });
    });
}

function getGenreByName(name) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name FROM genre WHERE name LIKE ?`;
        db.query(sql, [`%${name}%`], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getGenreByExactName(name) {
    return new Promise((resolve, reject) => {
        const sql = `SELECT id, name FROM genre WHERE name = ?`;
        db.query(sql, [name], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function postGenre(genre) {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO genre(name) VALUES (?)`;
        db.query(sql, [genre.name], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

function putGenre(genre) {
    return new Promise((resolve, reject) => {
        const sql = `UPDATE genre SET name = ? WHERE id = ?`;
        db.query(sql, [genre.name, genre.id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

function deleteGenre(id) {
    return new Promise((resolve, reject) => {
        const sql = `DELETE FROM genre WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) reject(err);
            else resolve(result.affectedRows);
        });
    });
}

module.exports = { getAllGenres, getGenreById, getGenreByName, getGenreByExactName, postGenre, putGenre, deleteGenre };
