const express = require('express');
const router = express.Router();
const { handleGetRatingByAlbumId, handleGetRatingByAlbumAndUser, handlePostRating, handlePutRating, handleDeleteRating } = require('../controllers/album-rating-controller');
const { authMiddleware } = require('../middleware/auth-middleware');

router.get('/search', handleGetRatingByAlbumAndUser);
router.get('/:albumId', handleGetRatingByAlbumId);
router.post('/', authMiddleware, handlePostRating);
router.put('/', authMiddleware, handlePutRating);
router.delete('/', authMiddleware, handleDeleteRating)

module.exports = router;