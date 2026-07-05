const { fetchSongsByAlbumId, fetchSongById, fetchPostSong, fetchPutSong, fetchDeleteSong } = require('../services/song-service');

async function handleGetSongsByAlbumId(req, res) {
    try {
        const songs = await fetchSongsByAlbumId(req.params.albumId);
        res.json(songs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleGetSongById(req, res) {
    try {
        const song = await fetchSongById(req.params.id);
        if (!song)
            return res.status(404).json({ error: "Song not found" });
        res.json(song);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handlePostSong(req, res) {
    try {
        const insertId = await fetchPostSong(req.body);
        res.status(201).json({ id: insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handlePutSong(req, res) {
    try {
        const song = { ...req.body, id: req.params.id };
        const affectedRows = await fetchPutSong(song);
        if (affectedRows > 0) {
            res.status(200).json({ message: "Song updated successfully." });
        } else {
            res.status(404).json({ message: "Song not found." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleDeleteSong(req, res) {
    try {
        const affectedRows = await fetchDeleteSong(req.params.id);
        if (affectedRows > 0) {
            res.status(200).json({ message: "Song deleted successfully." });
        } else {
            res.status(404).json({ message: "Song not found." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = { handleGetSongsByAlbumId, handleGetSongById, handlePostSong, handlePutSong, handleDeleteSong };
