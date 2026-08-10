const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

const albumRoutes = require('./routes/album-routes');
app.use('/albums', albumRoutes);

const userRoutes = require('./routes/user-routes');
app.use('/users', userRoutes);

const albumRatingRoutes = require('./routes/album-rating-routes');
app.use('/album-ratings', albumRatingRoutes);

const listenedRoutes = require('./routes/listened-album-routes');
app.use('/listened-albums', listenedRoutes);

const listRoutes = require('./routes/list-routes');
app.use('/lists', listRoutes);

const listAlbumRoutes = require('./routes/list-album-routes');
app.use('/list-albums', listAlbumRoutes);

const artistRoutes = require('./routes/artist-routes');
app.use('/artists', artistRoutes);

const genreRoutes = require('./routes/genre-routes');
app.use('/genres', genreRoutes);

const songRoutes = require('./routes/song-routes');
app.use('/songs', songRoutes);

app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`);
});
