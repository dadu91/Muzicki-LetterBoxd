const express = require('express');
const router = express.Router();
const { handleGetSongsByAlbumId, handleGetSongById, handlePostSong, handlePutSong, handleDeleteSong } = require('../controllers/song-controller');
const { authMiddleware } = require('../middleware/auth-middleware');
const { adminMiddleware } = require('../middleware/admin-middleware');

router.get('/album/:albumId', handleGetSongsByAlbumId);
router.get('/:id', handleGetSongById);
router.post('/', authMiddleware, adminMiddleware, handlePostSong);
router.put('/:id', authMiddleware, adminMiddleware, handlePutSong);
router.delete('/:id', authMiddleware, adminMiddleware, handleDeleteSong);

module.exports = router;
