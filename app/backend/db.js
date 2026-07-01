const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'helt1234',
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
