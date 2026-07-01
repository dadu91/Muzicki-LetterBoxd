const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const albumRoutes = require('./routes/album-route');
app.use('/albums', albumRoutes);

app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`);
});
