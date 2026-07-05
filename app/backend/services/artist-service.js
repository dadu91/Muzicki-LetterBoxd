const { getAllArtists, getArtistById, getArtistByName, postArtist, putArtist, deleteArtist } = require('../repositories/artist-repository');

async function fetchAllArtists() {
    return await getAllArtists();
}

async function fetchArtistById(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");
    return await getArtistById(id);
}

async function fetchArtistByName(name) {
    return await getArtistByName(name);
}

async function fetchPostArtist(artist) {
    const existing = await getArtistByName(artist.name);
    const exact = existing.some(a => a.name.toLowerCase() === artist.name.toLowerCase());
    if (exact)
        throw new Error("Artist already exists!");
    return await postArtist(artist);
}

async function fetchPutArtist(artist) {
    if (isNaN(artist.id))
        throw new Error("ID must be a number!");
    return await putArtist(artist);
}

async function fetchDeleteArtist(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");
    return await deleteArtist(id);
}

module.exports = { fetchAllArtists, fetchArtistById, fetchArtistByName, fetchPostArtist, fetchPutArtist, fetchDeleteArtist };
