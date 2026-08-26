const db = require('../db');

// GET RUTE
function getAllAlbums() {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, album.album_cover,artist.name AS artist_name, album.release_year
            FROM album
            JOIN artist ON album.artist_id = artist.id
        `;
        
        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getAlbumByTitle(title) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, album.album_cover, artist.name as artist_name, album.release_year
            FROM album
            JOIN artist ON album.artist_id = artist.id
            WHERE album.title LIKE ?
        `;

        db.query(sql, [`%${title}%`], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getAlbumById(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, album.spotify_url, album.pitchfork_url, album.album_cover, artist.name as artist_name, album.release_year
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
            SELECT album.id, album.title, album.album_cover, artist.name as artist_name, album.release_year
            FROM album
            JOIN artist ON album.artist_id = artist.id
            JOIN album_genre ON album.id = album_genre.album_id
            JOIN genre ON genre.id = album_genre.genre_id
            WHERE genre.name = ?
        `;

        db.query(sql, [genre], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getAlbumsSorted(order, sort) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, album.album_cover, artist.name as artist_name, album.release_year
            FROM album
            JOIN artist ON album.artist_id = artist.id
            ORDER BY ${order} ${sort}
        `;

        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

function getAlbumsFiltered(genres, year, sortOption) {
    let queryForGenres = "";
    let queryForYear = "";
    let queryForSortOption = "";
    
    if (genres && genres.length > 0) {
        queryForGenres = `WHERE genre.name IN (${genres.map(g => `'${g}'`).join(',')})`;
    }
    
    if (year) {
        const yearNum = Number(year);
        const query = `album.release_year >= ${yearNum} AND album.release_year < ${yearNum + 10}`;
        if (queryForGenres === "") 
            queryForYear = "WHERE " + query;
        else 
            queryForYear = "AND " + query;  
    }

    if(sortOption) {
        if (sortOption === 'newest')
            queryForSortOption = "ORDER BY album.release_year DESC";
        else if (sortOption === 'oldest')
            queryForSortOption = "ORDER BY album.release_year ASC";
        else if (sortOption === 'best_rated')
            queryForSortOption = "ORDER BY AVG(album_rating.rating) DESC";
        else if (sortOption === 'worst_rated')
            queryForSortOption = "ORDER BY AVG(album_rating.rating) ASC";
        else if (sortOption === 'popular')
            queryForSortOption = "ORDER BY COUNT(album_rating.rating) DESC";
    }

    return new Promise((resolve, reject) => {
        const sql = `
            SELECT album.id, album.title, album.album_cover, 
            artist.id as artist_id, artist.name as artist_name, artist.picture as artist_picture, album.release_year
            FROM album
            JOIN artist ON album.artist_id = artist.id
            JOIN album_genre ON album.id = album_genre.album_id
            LEFT JOIN genre ON album_genre.genre_id = genre.id
            LEFT JOIN album_rating ON album_rating.album_id = album.id
            ${queryForGenres}
            ${queryForYear}
            GROUP BY album.id
            ${queryForSortOption}
        `;

        db.query(sql, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        }) 
    })
}

// POST RUTE
function postAlbum(album) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO album(artist_id, title, release_year, album_cover, spotify_url, pitchfork_url) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [album.artist_id, album.title, album.release_year, album.album_cover, album.spotify_url, album.pitchfork_url], (err, result) => {
            if (err) reject(err);
            else resolve(result.insertId);
        });
    });
}

//PUT RUTE
function putAlbum(album) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE album SET title = ?, release_year = ?, album_cover = ?, artist_id = ?, spotify_url = ?, pitchfork_url = ?
            WHERE id = ?
        `

        db.query(sql, [album.title, album.release_year, album.album_cover, album.artist_id, album.spotify_url, album.pitchfork_url, album.id], (err, result) => {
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

module.exports = { getAllAlbums, getAlbumByTitle, getAlbumById, getAlbumsByGenre, getAlbumsSorted, getAlbumsFiltered, postAlbum, putAlbum, deleteAlbum };