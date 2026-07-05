const { fetchAllArtists, fetchArtistById, fetchArtistByName, fetchPostArtist, fetchPutArtist, fetchDeleteArtist } = require('../services/artist-service');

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

async function handlePostArtist(req, res) {
    try {
        const insertId = await fetchPostArtist(req.body);
        res.status(201).json({ id: insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handlePutArtist(req, res) {
    try {
        const artist = { ...req.body, id: req.params.id };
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
