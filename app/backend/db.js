const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'peak_music_db'
});

db.connect((err) => {
    if (err) {
        console.error('Greska pri povezivanju sa bazom: ', err);
    } else {
        console.log('Povezan na bazu!');
    }
});

module.exports = db;
