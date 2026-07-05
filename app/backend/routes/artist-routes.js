const express = require('express');
const router = express.Router();
const { handleGetAllArtists, handleGetArtistById, handleGetArtistByName, handlePostArtist, handlePutArtist, handleDeleteArtist } = require('../controllers/artist-controller');
const { authMiddleware } = require('../middleware/auth-middleware');
const { adminMiddleware } = require('../middleware/admin-middleware');

router.get('/', handleGetAllArtists);
router.get('/search', handleGetArtistByName);
router.get('/:id', handleGetArtistById);
router.post('/', authMiddleware, adminMiddleware, handlePostArtist);
router.put('/:id', authMiddleware, adminMiddleware, handlePutArtist);
router.delete('/:id', authMiddleware, adminMiddleware, handleDeleteArtist);

module.exports = router;
