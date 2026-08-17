const { getSongsByAlbumId, getSongById, postSong, putSong, deleteSong } = require('../repositories/song-repository');

async function fetchSongsByAlbumId(albumId) {
    if (isNaN(albumId))
        throw new Error("ID must be a number!");
    return await getSongsByAlbumId(albumId);
}

async function fetchSongById(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");
    return await getSongById(id);
}

async function fetchPostSong(song) {
    if (song.albumName) {
        const album = await getAlbumByExactName(song.albumName);
        song.album_id = album[0].id;
    }

    if (isNaN(song.album_id))
        throw new Error("album_id must be a number!");

    return await postSong(song);
}

async function fetchPutSong(song) {
    if (isNaN(song.id))
        throw new Error("ID must be a number!");
    return await putSong(song);
}

async function fetchDeleteSong(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");
    return await deleteSong(id);
}

module.exports = { fetchSongsByAlbumId, fetchSongById, fetchPostSong, fetchPutSong, fetchDeleteSong };
