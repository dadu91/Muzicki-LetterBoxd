const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const albumRoutes = require('./routes/album-routes.js');
app.use('/albums', albumRoutes);

const userRoutes = require('./routes/user-routes.js');
app.use('/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`);
});
