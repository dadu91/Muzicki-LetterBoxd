const { fetchAllArtists, fetchArtistById, fetchArtistByName, fetchPostArtist, fetchPutArtist, fetchDeleteArtist } = require('../services/artist-service');

//GET RUTE
async function handleGetAllArtists(req, res) {
    try {
        const artists = await fetchAllArtists();
        res.json(artists);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleGetArtistById(req, res) {
    try {
        const artist = await fetchArtistById(req.params.id);
        if (!artist)
            return res.status(404).json({ error: "Artist not found" });
        res.json(artist);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleGetArtistByName(req, res) {
    try {
        const artists = await fetchArtistByName(req.query.name);
        res.json(artists);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//POST RUTE
async function handlePostArtist(req, res) {
    try {
        const artist = {
            ...req.body,
            picture: req.file ? req.file.filename : null
        };
            const insertId = await fetchPostArtist(artist);
        res.status(201).json({ id: insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//PUT RUTE
async function handlePutArtist(req, res) {
    try {
        const artist = {
            ...req.body,
            id: req.params.id,
            picture: req.file ? req.file.filename : null
        };
        const affectedRows = await fetchPutArtist(artist);
        if (affectedRows > 0) {
            res.status(200).json({ message: "Artist updated successfully." });
        } else {
            res.status(404).json({ message: "Artist not found." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//DELETE RUTE
async function handleDeleteArtist(req, res) {
    try {
        const affectedRows = await fetchDeleteArtist(req.params.id);
        if (affectedRows > 0) {
            res.status(200).json({ message: "Artist deleted successfully." });
        } else {
            res.status(404).json({ message: "Artist not found." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = { handleGetAllArtists, handleGetArtistById, handleGetArtistByName, handlePostArtist, handlePutArtist, handleDeleteArtist };
