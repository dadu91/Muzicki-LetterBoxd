const { getRatingsByAlbumId, getRatingByAlbumAndUser, postRating, putRating, deleteRating } = require('../repositories/album-rating-repository');

//GET RUTE
async function fetchGetRatingByAlbumId(albumId) {
    if (isNaN(albumId))
        throw new Error("ID must be a number!");

    return await getRatingsByAlbumId(albumId);
}

async function fetchGetRatingByAlbumAndUser(albumId, userId) {
    if (isNaN(albumId) || isNaN(userId))
        throw new Error("ID must be a number!");

    return await getRatingByAlbumAndUser(albumId, userId);
}

//POST RUTE
async function fetchPostRating(albumRating) {
    if (albumRating.rating < 0 || albumRating.rating > 10)
        throw new Error("Out of bound rating!");
    if (albumRating.comment.length > 200)
        throw new Error("out of bound comment!");

    return await postRating(albumRating);
}

//PUT RUTE
async function fetchPutRating(albumRating) {
    if (albumRating.rating < 0 || albumRating.rating > 10)
        throw new Error("Out of bound rating!");
    if (albumRating.comment.length > 200)
        throw new Error("out of bound comment!");

    return await putRating(albumRating);
}

//DELETE RUTE
async function fetchDeleteRating(albumId, userId) {
    if (isNaN(albumId) || isNaN(userId))
        throw new Error("ID must be a number!");   

    return await deleteRating(albumId, userId);
}

module.exports = { fetchGetRatingByAlbumId, fetchGetRatingByAlbumAndUser, fetchPostRating, fetchPutRating, fetchDeleteRating };