const express = require('express');
const router = express.Router();

const { handleGetAlbumsByListId, handlePostAlbumToList, handleDeleteAlbumFromList } = require('../controllers/list-album-controller');
const { authMiddleware } = require('../middleware/auth-middleware');

router.get('/:listId', handleGetAlbumsByListId);
router.post('/', authMiddleware, handlePostAlbumToList);
router.delete('/', authMiddleware, handleDeleteAlbumFromList);

module.exports = router;