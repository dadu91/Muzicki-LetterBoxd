const { getListenedByUserId, getListenedByAlbumAndUser, postListened, deleteListened } = require('../repositories/listened-albums-repository');

//GET RUTE
async function fetchGetListenedByUserId(userId) {
    if (isNaN(userId))
        throw new Error("ID must be a number!");

    return await getListenedByUserId(userId);
}

async function fetchGetListenedByAlbumAndUser(albumId, userId) {
    if (isNaN(albumId) || isNaN(userId))
        throw new Error("ID must be a number!");

    return await getListenedByAlbumAndUser(albumId, userId);
}

//POST RUTE
async function fetchPostListened(albumId, userId) {
    if (isNaN(albumId) || isNaN(userId))
        throw new Error("ID must be a number!");
    
    return await postListened(albumId, userId);
}

//DELETE RUTE
async function fetchDeleteListened(albumId, userId) {
    if (isNaN(albumId) || isNaN(userId))
        throw new Error("ID must be a number!");
    
    return await deleteListened(albumId, userId);
}

module.exports = { fetchGetListenedByUserId, fetchGetListenedByAlbumAndUser, fetchPostListened, fetchDeleteListened };