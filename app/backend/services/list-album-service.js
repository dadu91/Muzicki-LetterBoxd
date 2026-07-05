const { getAlbumsByListId, postAlbumToList, deleteAlbumFromList } = require('../repositories/list-album-repository');

//GET RUTE
async function fetchGetAlbumsByListId(listId) {
    if (isNaN(listId))
        throw new Error("ID must be a number!");

    return await getAlbumsByListId(listId);
}

//POST RUTE
async function fetchPostAlbumToList(listId, albumId) {
    if (isNaN(listId) || isNaN(albumId))
        throw new Error("ID must be a number!");
    
    return await postAlbumToList(listId, albumId);
}

//DELETE RUTE
async function fetchDeleteAlbumFromList(listId, albumId) {
    if (isNaN(listId) || isNaN(albumId))
        throw new Error("ID must be a number!");

    return await deleteAlbumFromList(listId, albumId);
}

module.exports = { fetchGetAlbumsByListId, fetchPostAlbumToList, fetchDeleteAlbumFromList };