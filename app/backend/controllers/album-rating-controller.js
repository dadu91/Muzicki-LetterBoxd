const { fetchGetRatingByAlbumId, fetchGetRatingByAlbumAndUser, fetchPostRating, fetchPutRating, fetchDeleteRating } = require('../services/album-rating-service');

//GET RUTE
async function handleGetRatingByAlbumId(req, res) {
    try {
        const albumId = req.params.albumId;
        const albumRating = await fetchGetRatingByAlbumId(albumId);
        res.json(albumRating);
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

async function handleGetRatingByAlbumAndUser(req, res) {
    try {
        const albumId = req.query.albumId;
        const userId = req.query.userId;
        const albumRating = await fetchGetRatingByAlbumAndUser(albumId, userId);
        res.json(albumRating);
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

//POST RUTE
async function handlePostRating(req, res) {
    try {
        const albumId = req.query.albumId;
        const userId = req.user.id;
        const albumRatingReq = req.body;
        const albumRating = {
            ...albumRatingReq,
            albumId: albumId, 
            userId: userId
        };

        const affectedRows = await fetchPostRating(albumRating);
        if (affectedRows > 0) {
            res.status(201).json({message: "Album rating created successfully."});
        } else {
            res.status(404).json({message: "Album rating not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

//PUT RUTE
async function handlePutRating(req, res) {
    try {
        const albumId = req.query.albumId;
        const userId = req.user.id;
        const albumRatingReq = req.body;
        const albumRating = {
            ...albumRatingReq,
            albumId: albumId, 
            userId: userId
        };

        const affectedRows = await fetchPutRating(albumRating);
        if (affectedRows > 0) {
            res.status(200).json({message: "Album rating updated successfully."});
        } else {
            res.status(404).json({message: "Album rating not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

//DELETE RUTE
async function handleDeleteRating(req, res) {
    try {
        const albumId = req.query.albumId;
        const userId = req.user.id;

        const affectedRows = await fetchDeleteRating(albumId, userId);
        if (affectedRows > 0) {
            res.status(200).json({message: "Album rating deleted successfully."});
        } else {
            res.status(404).json({message: "Album rating not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

module.exports = { handleGetRatingByAlbumId, handleGetRatingByAlbumAndUser, handlePostRating, handlePutRating, handleDeleteRating };