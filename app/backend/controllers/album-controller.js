const { fetchAllAlbums, fetchAlbumByTitle, fetchAlbumById, fetchAlbumsByGenre, fetchAlbumsSorted, fetchAlbumsFiltered, fetchPostAlbum, fetchPutAlbum, fetchDeleteAlbum } = require('../services/album-service');

//GET RUTE
async function handleGetAllAlbums(req, res) {
    try {
        const albums = await fetchAllAlbums();
        res.json(albums);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function handleGetAlbumByTitle(req, res) {
    try {
        const title = req.query.title;
        const albums = await fetchAlbumByTitle(title);
        res.json(albums);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleGetAlbumById(req, res) {
    try {
        const id = req.params.id;
        const album = await fetchAlbumById(id);

        if (!album) {
            return res.status(404).json({ error: "Album not found" });
        }

        res.json(album);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleAlbumsByGenre(req, res) {
    try {
        const genre = req.query.name;
        const albums = await fetchAlbumsByGenre(genre);

        res.json(albums);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleAlbumsSorted(req, res) {
    try {
        const order = req.query.order;
        const sort = req.query.sort;

        const albums = await fetchAlbumsSorted(order, sort);

        res.json(albums);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleAlbumsFiltered(req, res) {
    try {
        const genres = req.query.genres ? req.query.genres.split(',') : [];
        const year = req.query.year;
        const sortOption = req.query.sortOption;

        const albums = await fetchAlbumsFiltered(genres, year, sortOption);
        
        res.json(albums);
    } catch (err) {{
        res.status(500).json({error: err.message});
    }}
}

//POST RUTE
async function handlePostAlbum(req, res) {
    try {
        const album = {
            ...req.body,
            album_cover: req.file ? req.file.filename : null
        };
        const insertId = await fetchPostAlbum(album);
        res.status(201).json({ id: insertId });
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//PUT RUTE
async function handlePutAlbum(req, res) {
    try {
        const id = req.params.id;
        const albumReq = req.body;
        const album = {
            ...albumReq,
            id: id,
            album_cover: req.file ? req.file.filename : null
        };

        const affectedRows = await fetchPutAlbum(album);
        if (affectedRows > 0) {
            res.status(200).json({message: "Album updated successfully."});
        } else {
            res.status(404).json({message: "Album not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }  
}

//DELETE RUTE
async function handleDeleteAlbum(req, res) {
    try {
        const affectedRows = await fetchDeleteAlbum(req.params.id);

        if (affectedRows > 0) {
            res.status(200).json({message: "Album deleted successfully."});
        } else {
            res.status(404).json({message: "Album not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

module.exports = { handleGetAllAlbums, handleGetAlbumByTitle, handleGetAlbumById, handleAlbumsByGenre, handleAlbumsSorted, handleAlbumsFiltered, handlePostAlbum, handlePutAlbum, handleDeleteAlbum };
