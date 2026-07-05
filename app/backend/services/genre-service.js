const { getAllGenres, getGenreById, getGenreByName, postGenre, putGenre, deleteGenre } = require('../repositories/genre-repository');

async function fetchAllGenres() {
    return await getAllGenres();
}

async function fetchGenreById(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");
    return await getGenreById(id);
}

async function fetchGenreByName(name) {
    return await getGenreByName(name);
}

async function fetchPostGenre(genre) {
    const existing = await getGenreByName(genre.name);
    const exact = existing.some(g => g.name.toLowerCase() === genre.name.toLowerCase());
    if (exact)
        throw new Error("Genre already exists!");
    return await postGenre(genre);
}

async function fetchPutGenre(genre) {
    if (isNaN(genre.id))
        throw new Error("ID must be a number!");
    return await putGenre(genre);
}

async function fetchDeleteGenre(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");
    return await deleteGenre(id);
}

module.exports = { fetchAllGenres, fetchGenreById, fetchGenreByName, fetchPostGenre, fetchPutGenre, fetchDeleteGenre };
