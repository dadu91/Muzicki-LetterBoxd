const { fetchAllGenres, fetchGenreById, fetchGenreByName, fetchPostGenre, fetchPutGenre, fetchDeleteGenre } = require('../services/genre-service');

async function handleGetAllGenres(req, res) {
    try {
        const genres = await fetchAllGenres();
        res.json(genres);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleGetGenreById(req, res) {
    try {
        const genre = await fetchGenreById(req.params.id);
        if (!genre)
            return res.status(404).json({ error: "Genre not found" });
        res.json(genre);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleGetGenreByName(req, res) {
    try {
        const genres = await fetchGenreByName(req.query.name);
        res.json(genres);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handlePostGenre(req, res) {
    try {
        const insertId = await fetchPostGenre(req.body);
        res.status(201).json({ id: insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handlePutGenre(req, res) {
    try {
        const genre = { ...req.body, id: req.params.id };
        const affectedRows = await fetchPutGenre(genre);
        if (affectedRows > 0) {
            res.status(200).json({ message: "Genre updated successfully." });
        } else {
            res.status(404).json({ message: "Genre not found." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleDeleteGenre(req, res) {
    try {
        const affectedRows = await fetchDeleteGenre(req.params.id);
        if (affectedRows > 0) {
            res.status(200).json({ message: "Genre deleted successfully." });
        } else {
            res.status(404).json({ message: "Genre not found." });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = { handleGetAllGenres, handleGetGenreById, handleGetGenreByName, handlePostGenre, handlePutGenre, handleDeleteGenre };
