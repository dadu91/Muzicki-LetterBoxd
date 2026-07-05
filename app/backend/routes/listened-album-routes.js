const express = require('express');
const router = express.Router();
const { handleGetListenedByUserId, handleGetListenedByAlbumAndUser, handlePostListened, handleDeleteListened } = require('../controllers/listened-albums-controller');
const { authMiddleware } = require('../middleware/auth-middleware');

router.get('/search', handleGetListenedByAlbumAndUser);
router.get('/:id', handleGetListenedByUserId);
router.post('/:albumId', authMiddleware, handlePostListened);
router.delete('/:albumId', authMiddleware, handleDeleteListened);

module.exports = router;