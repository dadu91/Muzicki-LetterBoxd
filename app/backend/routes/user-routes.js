const express = require('express');
const router = express.Router();
const { handleGetUserById, handleGetUserByUsername, handleRegisterUser, handleLoginUser, handlePutUser, handleDeleteOwnAccount, handleDeleteUser } = require('../controllers/user-controller');
const { authMiddleware } = require('../middleware/auth-middleware');

router.get('/search', handleGetUserByUsername);
router.get('/:id', handleGetUserById);
router.post('/register', handleRegisterUser);
router.post('/login', handleLoginUser);
router.put('/:id', authMiddleware, handlePutUser);
router.delete('/me', authMiddleware, handleDeleteOwnAccount);
router.delete('/:id', authMiddleware, handleDeleteUser);

module.exports = router;