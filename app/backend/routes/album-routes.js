const express = require('express');
const router = express.Router();
const { handleGetAllAlbums, handleGetAlbumByTitle, handleGetAlbumById, handleAlbumsByGenre, handleAlbumsSorted, handleAlbumsFiltered, handlePostAlbum, handlePutAlbum, handleDeleteAlbum } = require('../controllers/album-controller');
const { authMiddleware } = require('../middleware/auth-middleware');
const { adminMiddleware } = require('../middleware/admin-middleware');
const { upload } = require('../middleware/upload-middleware');

router.get('/', handleGetAllAlbums);
router.get('/search', handleGetAlbumByTitle);
router.get('/genre', handleAlbumsByGenre );
router.get('/sorted', handleAlbumsSorted);
router.get('/filtered', handleAlbumsFiltered);
router.get('/:id', handleGetAlbumById);
router.post('/', authMiddleware, adminMiddleware, upload.single('album_cover'),handlePostAlbum);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('album_cover'), handlePutAlbum);
router.delete('/:id', authMiddleware, adminMiddleware, handleDeleteAlbum);

module.exports = router;
