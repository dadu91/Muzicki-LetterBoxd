const express = require('express');
const router = express.Router();

const { handleGetListById, handleGetListsByUserId, handleGetListsByTitle, handlePostList, handlePutList, handleDeleteList } = require('../controllers/list-controller');
const { authMiddleware } = require('../middleware/auth-middleware');

router.get('/search-user/:userId', handleGetListsByUserId);
router.get('/search-title', handleGetListsByTitle);
router.get('/:id', handleGetListById);
router.post('/', authMiddleware, handlePostList);
router.put('/:id', authMiddleware, handlePutList);
router.delete('/:id', authMiddleware, handleDeleteList);

module.exports = router;