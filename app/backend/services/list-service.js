const { getListById, getListsByUserId, getListsByTitle, postList, putList, deleteList } = require('../repositories/list-repository');

//GET RUTE
async function fetchGetListById(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");

    return await getListById(id);
}

async function fetchGetListsByUserId(userId) {
    if (isNaN(userId))
        throw new Error("ID must be a number!");

    return await getListsByUserId(userId);
}

async function fetchGetListsByTitle(title) {
    return await getListsByTitle(title);
}

//POST RUTE
async function fetchPostList(list) {
    if (list.title.length > 30)
        throw new Error("Title must have under 30 characters!");
    if (list.description.length > 60)
        throw new Error("Description must have under 60 characters!");

    return await postList(list);
}

//PUT RUTE
async function fetchPutList(list) {
    if (list.title.length > 30)
        throw new Error("Title must have under 30 characters!");
    if (list.description.length > 60)
        throw new Error("Description must have under 60 characters!");

    return await putList(list);
}

//DELETE RUTE
async function fetchDeleteList(id) {
    if (isNaN(id))
        throw new Error("ID must be a number!");

    return await deleteList(id);
}

module.exports = { fetchGetListById, fetchGetListsByUserId, fetchGetListsByTitle, fetchPostList, fetchPutList, fetchDeleteList };