const { fetchGetListById, fetchGetListsByUserId, fetchGetListsByTitle, fetchPostList, fetchPutList, fetchDeleteList } = require('../services/list-service');

//GET RUTE
async function handleGetListById(req, res) {
    try {
        const id = req.params.id;
        const list = await fetchGetListById(id);
        res.json(list);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleGetListsByUserId(req, res) {
    try {
        const userId = req.params.userId;
        const list = await fetchGetListsByUserId(userId);
        res.json(list);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleGetListsByTitle(req, res) {
    try {
        const title = req.query.title;
        const list = await fetchGetListsByTitle(title);
        res.json(list);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//POST RUTE
async function handlePostList(req, res) {
    try {
        const userId = req.user.id;
        const listReq = req.body;
        const list = {
            ...listReq,
            userId: userId
        };

        const insertId = await fetchPostList(list);
        res.status(201).json({id: insertId});
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//PUT RUTE
async function handlePutList(req, res) {
    try {
        const id = req.params.id;
        const userId = req.user.id;
        const listReq = req.body;
        const list = {
            ...listReq,
            id: id,
            userId: userId
        };

        const affectedRows = await fetchPutList(list);
        if (affectedRows > 0) {
            res.status(200).json({message: "List updated successfully."});
        } else {
            res.status(404).json({message: "List not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//DELETE RUTE
async function handleDeleteList(req, res) {
    try {
        const id = req.params.id;

        const affectedRows = await fetchDeleteList(id);
        if (affectedRows > 0) {
            res.status(200).json({message: "List deleted successfully."});
        } else {
            res.status(404).json({message: "List not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

module.exports = { handleGetListById, handleGetListsByUserId, handleGetListsByTitle, handlePostList, handlePutList, handleDeleteList };