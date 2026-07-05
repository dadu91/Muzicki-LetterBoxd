const { fetchGetListenedByUserId, fetchGetListenedByAlbumAndUser, fetchPostListened, fetchDeleteListened } = require('../services/listened-albums-service');

//GET RUTE
async function handleGetListenedByUserId(req, res) {
    try {
        const userId = req.params.userId;
        const listened = await fetchGetListenedByUserId(userId);
        res.json(listened);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleGetListenedByAlbumAndUser(req, res) {
    try {
        const albumId = req.query.albumId;
        const userId = req.query.userId;
        const listened = await fetchGetListenedByAlbumAndUser(albumId, userId);
        res.json(listened);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//POST RUTE
async function handlePostListened(req, res) {
    try {
        const albumId = req.params.albumId;
        const userId = req.user.id;

        const affectedRows = await fetchPostListened(albumId, userId);
        if (affectedRows > 0) {
            res.status(201).json({message: "Listened album created successfully."});
        } else {
            res.status(404).json({message: "Listened album not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//DELETE RUTE
async function handleDeleteListened(req, res) {
    try {
        const albumId = req.params.albumId;
        const userId = req.user.id;

        const affectedRows = await fetchDeleteListened(albumId, userId);
        if (affectedRows > 0) {
            res.status(200).json({message: "Listened album deleted successfully."});
        } else {
            res.status(404).json({message: "Listened album not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

module.exports = { handleGetListenedByUserId, handleGetListenedByAlbumAndUser, handlePostListened, handleDeleteListened }; 