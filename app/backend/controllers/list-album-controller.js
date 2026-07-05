const { fetchGetAlbumsByListId, fetchPostAlbumToList, fetchDeleteAlbumFromList } = require('../services/list-album-service');

//GET RUTE
async function handleGetAlbumsByListId(req, res) {
    try {
        const listId = req.params.listId;
        const list = await fetchGetAlbumsByListId(listId);
        res.json(list);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//POST RUTE
async function handlePostAlbumToList(req, res) {
    try {
        const listId = req.query.listId;
        const albumId = req.query.albumId;

        const affectedRows = await fetchPostAlbumToList(listId, albumId);
        if (affectedRows > 0) {
            res.status(201).json({message: "Album added to list successfully."});
        } else {
            res.status(404).json({message: "List or album not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//DELETE RUTE
async function handleDeleteAlbumFromList(req, res) {
    try {
        const listId = req.query.listId;
        const albumId = req.query.albumId;

        const affectedRows = await fetchDeleteAlbumFromList(listId, albumId);
        if (affectedRows > 0) {
            res.status(200).json({message: "Album deleted from list successfully."});
        } else {
            res.status(404).json({message: "List or album not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

module.exports = { handleGetAlbumsByListId, handlePostAlbumToList, handleDeleteAlbumFromList };