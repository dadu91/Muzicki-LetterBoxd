const express = require('express');
const router = express.Router();
const { handleGetAllGenres, handleGetGenreById, handleGetGenreByName, handlePostGenre, handlePutGenre, handleDeleteGenre } = require('../controllers/genre-controller');
const { authMiddleware } = require('../middleware/auth-middleware');
const { adminMiddleware } = require('../middleware/admin-middleware');

router.get('/', handleGetAllGenres);
router.get('/search', handleGetGenreByName);
router.get('/:id', handleGetGenreById);
router.post('/', authMiddleware, adminMiddleware, handlePostGenre);
router.put('/:id', authMiddleware, adminMiddleware, handlePutGenre);
router.delete('/:id', authMiddleware, adminMiddleware, handleDeleteGenre);

module.exports = router;
