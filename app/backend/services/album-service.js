const { getAllAlbums, getAlbumByTitle, getAlbumById, getAlbumsByGenre, getAlbumsSorted, postAlbum, putAlbum, deleteAlbum } = require('../repositories/album-repository');

//GET RUTE
async function fetchAllAlbums() {
    return await getAllAlbums();
}

async function fetchAlbumByTitle(title) {
    return await getAlbumByTitle(title);
}

async function fetchAlbumById(id) {
    if (isNaN(id)) {
        throw new Error("ID must be a number!");
    }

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

//POST RUTE
async function fetchPostAlbum(album) {
    const albumByTitle = await getAlbumByTitle(album.title);

    const sameArtist = albumByTitle.some(a => a.artist_id === album.artist_id);

    if (sameArtist) {
        throw new Error("Album alredy exists!");
    }

    return await postAlbum(album);
}

//PUT RUTE
async function fetchPutAlbum(album) {
    if (isNaN(album.id)) {
        throw new Error("ID must be a number!");
    }

    return await putAlbum(album);
}

//DELETE RUTE
async function fetchDeleteAlbum(id) {
    if (isNaN(id)) {
        throw new Error("ID must be a number!");
    }

    return await deleteAlbum(id);
}

module.exports = { fetchAllAlbums, fetchAlbumByTitle, fetchAlbumById, fetchAlbumsByGenre, fetchAlbumsSorted, fetchPostAlbum, fetchPutAlbum, fetchDeleteAlbum };