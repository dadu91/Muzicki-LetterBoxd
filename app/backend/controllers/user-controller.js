const { fetchGetUserById, fetchGetUserByUsername, fetchRegisterUser, fetchLoginUser, fetchPutUser, fetchDeleteUser } = require('../services/user-service');

//GET RUTE
async function handleGetUserById(req, res) {
    try {
        const id = req.params.id;
        const user = await fetchGetUserById(id);
        res.json(user);
    } catch (err) {
        res.status(500).json({error : err.message});
    }
}

async function handleGetUserByUsername(req, res) {
    try {
        const username = req.query.username;
        const user = await fetchGetUserByUsername(username);
        res.json(user);
    } catch (err) {
        res.status(500).json({error : err.message});
    }
}

//JAVNE RUTE / POST (register, login)
async function handleRegisterUser(req, res) {
    try {
        const user = req.body;
        const insertId = await fetchRegisterUser(user);

        res.status(201).json({ id: insertId });
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

async function handleLoginUser(req, res) {
    try {
        const token = await fetchLoginUser(req.body.username, req.body.password);
        res.json(token);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//PUT RUTE
async function handlePutUser(req, res) {
    try {
        const id = req.params.id;
        const userReq = req.body;
        const user = {id: id, ...userReq};

        const affectedRows = await fetchPutUser(user);
        if (affectedRows > 0) {
            res.status(200).json({message: "User updated successfully."});
        } else {
            res.status(404).json({message: "User not found."});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

//DELETE RUTE
async function handleDeleteUser(req, res) {
    try {
        const affectedRows = await fetchDeleteUser(req.params.id);

        if (affectedRows > 0) {
            res.status(200).json({message: "User deleted successfully."});
        } else {
            res.status(404).json({message: "User not found."});
        }
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

module.exports = { handleGetUserById, handleGetUserByUsername, handleRegisterUser, handleLoginUser, handlePutUser, handleDeleteUser }