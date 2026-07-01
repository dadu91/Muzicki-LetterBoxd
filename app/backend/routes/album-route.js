const express = require('express');
const router = express.Router();
const { handleGetAllAlbums, handleGetAlbumByTitle, handleGetAlbumById, handleAlbumsByGenre, handleAlbumsSorted, handlePostAlbum, handlePutAlbum, handleDeleteAlbum } = require('../controllers/album-controller');

router.get('/', handleGetAllAlbums);
router.get('/search', handleGetAlbumByTitle);
router.get('/genre', handleAlbumsByGenre );
router.get('/sorted', handleAlbumsSorted);
router.get('/:id', handleGetAlbumById);
router.post('/', handlePostAlbum);
router.put('/:id', handlePutAlbum);
router.delete('/:id', handleDeleteAlbum);

module.exports = router;
