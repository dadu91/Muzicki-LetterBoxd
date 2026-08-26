const { postAlbumGenre } = require('../repositories/album-genre-repository');
const { getAllAlbums, getAlbumByTitle, getAlbumById, getAlbumsByGenre, getAlbumsSorted, getAlbumsFiltered, postAlbum, putAlbum, deleteAlbum } = require('../repositories/album-repository');
const { getArtistByExactName } = require('../repositories/artist-repository');
const { getGenreByExactName } = require('../repositories/genre-repository');

//GET RUTE
async function fetchAllAlbums() {
    return await getAllAlbums();
}

async function fetchAlbumByTitle(title) {
    return await getAlbumByTitle(title);
}

async function fetchAlbumById(id) {
    if (isNaN(id)) 
        throw new Error("ID must be a number!");

    return await getAlbumById(id);
}

async function fetchAlbumsByGenre(genre) {
    return await getAlbumsByGenre(genre);
}

async function fetchAlbumsSorted(order, sort) {
    const orderAllowed = {
        "title": "album.title",
        "year": "album.release_year",
        "artist": "artist.name",
        "genre": "genre.name"
    };
    const sortAllowed = ["ASC", "DESC"];

    const orderCheck = orderAllowed[order];
    if (orderCheck && sortAllowed.includes(sort)) 
        return await getAlbumsSorted(orderCheck, sort);
    else {
        throw new Error("Invalid sort/order input!");
    }
}

async function fetchAlbumsFiltered(genres, year, sortOption) {
    if (year && (year < 1920 || year > 2026))
        throw new Error("Year out of bound!");
    const options = ["oldest", "newest", "best_rated", "worst_rated", "popular"]
    if (sortOption && !options.includes(sortOption))
        throw new Error("Invalid sort option type");
    
    return await getAlbumsFiltered(genres, year, sortOption);
}

//POST RUTE
async function fetchPostAlbum(album) {
    const albumByTitle = await getAlbumByTitle(album.title);
    const sameArtist = albumByTitle.some(a => a.artist_id === album.artist_id);

    if (sameArtist) {
        throw new Error("Album alredy exists!");
    }

    // ovdje pretvaram artist name koji saljem u ruti u artist id
    const artist = await getArtistByExactName(album.artist_name);
    album.artist_id = artist[0].id;

    //ovdje genre-ove koje dobijem po imenu pretvaram u id
    const genreIds = await Promise.all(
        album.genres.map(async genre => {
            const result = await getGenreByExactName(genre);
            return result[0].id;
        })
    );

    const albumId = await postAlbum(album);

    await Promise.all(
        genreIds.map(genreId => postAlbumGenre(albumId, genreId))
    );

    return albumId;
}

//PUT RUTE
async function fetchPutAlbum(album) {
    if (isNaN(album.id)) 
        throw new Error("ID must be a number!");

    return await putAlbum(album);
}

//DELETE RUTE
async function fetchDeleteAlbum(id) {
    if (isNaN(id)) {
        throw new Error("ID must be a number!");
    }

    return await deleteAlbum(id);
}

module.exports = { fetchAllAlbums, fetchAlbumByTitle, fetchAlbumById, fetchAlbumsByGenre, fetchAlbumsSorted, fetchAlbumsFiltered,fetchPostAlbum, fetchPutAlbum, fetchDeleteAlbum };