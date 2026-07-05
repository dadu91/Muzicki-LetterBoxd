const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const albumRoutes = require('./routes/album-routes');
app.use('/albums', albumRoutes);

const userRoutes = require('./routes/user-routes');
app.use('/users', userRoutes);

const albumRatingRoutes = require('./routes/album-rating-routes');
app.use('/album-ratings', albumRatingRoutes);

const listenedRoutes = require('./routes/listened-albums-routes');
app.use('/listened', listenedRoutes);

app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`);
});
