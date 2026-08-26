USE peak_music_db;

-- Izvođači
INSERT INTO artist (name, description) VALUES
('Radiohead', 'English alternative rock band from Abingdon'),
('Nirvana', 'American grunge band from Aberdeen'),
('The Beatles', 'English rock band from Liverpool'),
('Led Zeppelin', 'English rock band from London'),
('David Bowie', 'English singer-songwriter from London'),
('The Strokes', 'American rock band from New York');

-- Žanrovi
INSERT INTO genre (name) VALUES
('Alternative'),
('Grunge'),
('Indie Rock'),
('Pop Rock'),
('Hard Rock');

-- Za alterovane spotify i pitchfork linkove (UPDATE)
UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/4LH4d3cOWNNsVw41Gqt2kv',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9931-the-dark-side-of-the-moon/'
WHERE title = 'The Dark Side of the Moon';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/0bCAjiUamIFqKJsekOYuRw',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9932-wish-you-were-here/'
WHERE title = 'Wish You Were Here';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/6dVIqQ8qmQ5GBnJ9shOYGE',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/315-ok-computer/'
WHERE title = 'OK Computer';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/6GjwtEZcfenmOf6l18N7T7',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/316-kid-a/'
WHERE title = 'Kid A';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/2guirTSStGOfK9FoA0xABT',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9928-nevermind/'
WHERE title = 'Nevermind';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/0ETFjACtuP2ADo6LFhL6HN',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9929-abbey-road/'
WHERE title = 'Abbey Road';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/1J8QW9qsMLx3staWaHpQmU',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9930-led-zeppelin-iv/'
WHERE title = 'Led Zeppelin IV';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/7EMM3aA9DM3sAh7oSRSGMq',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9927-the-rise-and-fall-of-ziggy-stardust-and-the-spiders-from-mars/'
WHERE title = 'The Rise and Fall of Ziggy Stardust';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/2suffering4U9DP7CZTt8yl',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/394-is-this-it/'
WHERE title = 'Is This It';

UPDATE album SET 
    spotify_url = 'https://open.spotify.com/album/5HaZDmGqhD2m8qGpyEiZqQ',
    pitchfork_url = 'https://pitchfork.com/reviews/albums/9926-in-utero/'
WHERE title = 'In Utero';


-- UPDATE-ovan link za spotify na ID, zato sto samo treba dio nakon album/
UPDATE album SET spotify_url = '4LH4d3cOWNNsVw41Gqt2kv' WHERE title = 'The Dark Side of the Moon';
UPDATE album SET spotify_url = '0bCAjiUamIFqKJsekOYuRw' WHERE title = 'Wish You Were Here';
UPDATE album SET spotify_url = '6dVIqQ8qmQ5GBnJ9shOYGE' WHERE title = 'OK Computer';
UPDATE album SET spotify_url = '6GjwtEZcfenmOf6l18N7T7' WHERE title = 'Kid A';
UPDATE album SET spotify_url = '2UJcKiJxNryhL050F5Z1Fk' WHERE title = 'Nevermind';
UPDATE album SET spotify_url = '0ETFjACtuP2ADo6LFhL6HN' WHERE title = 'Abbey Road';
UPDATE album SET spotify_url = '1J8QW9qsMLx3staWaHpQmU' WHERE title = 'Led Zeppelin IV';
UPDATE album SET spotify_url = '7EMM3aA9DM3sAh7oSRSGMq' WHERE title = 'The Rise and Fall of Ziggy Stardust';
UPDATE album SET spotify_url = '2yNaksHgeMQM9Quse463b5' WHERE title = 'Is This It';
UPDATE album SET spotify_url = '7wOOA7l306K8HfBKfPoafr' WHERE title = 'In Utero';

-- UPDATE-ovani pitchfork linkovi
UPDATE album SET pitchfork_url = 'https://pitchfork.com/reviews/albums/radiohead-ok-computer-oknotok-1997-2017/' WHERE title = 'OK Computer';
UPDATE album SET pitchfork_url = 'https://pitchfork.com/reviews/albums/radiohead-kid-a-reissue/' WHERE title = 'Kid A';
UPDATE album SET pitchfork_url = 'https://pitchfork.com/reviews/albums/the-strokes-is-this-it/' WHERE title = 'Is This It';

-- Dodate pjesme
-- The Dark Side of the Moon
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Speak to Me', 0, 8, 1),
('Breathe', 0, 8, 2),
('On the Run', 0, 8, 3),
('Time', 0, 8, 4),
('The Great Gig in the Sky', 0, 8, 5),
('Money', 0, 8, 6),
('Us and Them', 0, 8, 7),
('Any Colour You Like', 0, 8, 8),
('Brain Damage', 0, 8, 9),
('Eclipse', 0, 8, 10);

-- Wish You Were Here
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Shine On You Crazy Diamond (Parts I-V)', 0, 9, 1),
('Welcome to the Machine', 0, 9, 2),
('Have a Cigar', 0, 9, 3),
('Wish You Were Here', 0, 9, 4),
('Shine On You Crazy Diamond (Parts VI-IX)', 0, 9, 5);

-- OK Computer
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Airbag', 0, 10, 1),
('Paranoid Android', 0, 10, 2),
('Subterranean Homesick Alien', 0, 10, 3),
('Exit Music (For a Film)', 0, 10, 4),
('Let Down', 0, 10, 5),
('Karma Police', 0, 10, 6),
('Fitter Happier', 0, 10, 7),
('Electioneering', 0, 10, 8),
('Climbing Up the Walls', 0, 10, 9),
('No Surprises', 0, 10, 10),
('Lucky', 0, 10, 11),
('The Tourist', 0, 10, 12);

-- Kid A
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Everything in Its Right Place', 0, 11, 1),
('Kid A', 0, 11, 2),
('The National Anthem', 0, 11, 3),
('How to Disappear Completely', 0, 11, 4),
('Treefingers', 0, 11, 5),
('Optimistic', 0, 11, 6),
('In Limbo', 0, 11, 7),
('Idioteque', 0, 11, 8),
('Morning Bell', 0, 11, 9),
('Motion Picture Soundtrack', 0, 11, 10);

-- Nevermind
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Smells Like Teen Spirit', 0, 12, 1),
('In Bloom', 0, 12, 2),
('Come as You Are', 0, 12, 3),
('Breed', 0, 12, 4),
('Lithium', 0, 12, 5),
('Polly', 0, 12, 6),
('Territorial Pissings', 0, 12, 7),
('Drain You', 0, 12, 8),
('Lounge Act', 0, 12, 9),
('Stay Away', 0, 12, 10),
('On a Plain', 0, 12, 11),
('Something in the Way', 0, 12, 12);

-- Abbey Road
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Come Together', 0, 13, 1),
('Something', 0, 13, 2),
('Maxwell''s Silver Hammer', 0, 13, 3),
('Oh! Darling', 0, 13, 4),
('Octopus''s Garden', 0, 13, 5),
('I Want You (She''s So Heavy)', 0, 13, 6),
('Here Comes the Sun', 0, 13, 7),
('Because', 0, 13, 8),
('You Never Give Me Your Money', 0, 13, 9),
('Sun King', 0, 13, 10),
('Mean Mr. Mustard', 0, 13, 11),
('Polythene Pam', 0, 13, 12),
('She Came In Through the Bathroom Window', 0, 13, 13),
('Golden Slumbers', 0, 13, 14),
('Carry That Weight', 0, 13, 15),
('The End', 0, 13, 16),
('Her Majesty', 0, 13, 17);

-- Led Zeppelin IV
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Black Dog', 0, 14, 1),
('Rock and Roll', 0, 14, 2),
('The Battle of Evermore', 0, 14, 3),
('Stairway to Heaven', 0, 14, 4),
('Misty Mountain Hop', 0, 14, 5),
('Four Sticks', 0, 14, 6),
('Going to California', 0, 14, 7),
('When the Levee Breaks', 0, 14, 8);

-- The Rise and Fall of Ziggy Stardust
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Five Years', 0, 15, 1),
('Soul Love', 0, 15, 2),
('Moonage Daydream', 0, 15, 3),
('Starman', 0, 15, 4),
('It Ain''t Easy', 0, 15, 5),
('Lady Stardust', 0, 15, 6),
('Star', 0, 15, 7),
('Hang On to Yourself', 0, 15, 8),
('Ziggy Stardust', 0, 15, 9),
('Suffragette City', 0, 15, 10),
('Rock ''n'' Roll Suicide', 0, 15, 11);

-- Is This It
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Is This It', 0, 16, 1),
('The Modern Age', 0, 16, 2),
('Soma', 0, 16, 3),
('Barely Legal', 0, 16, 4),
('Someday', 0, 16, 5),
('Alone, Together', 0, 16, 6),
('Last Nite', 0, 16, 7),
('Hard to Explain', 0, 16, 8),
('New York City Cops', 0, 16, 9),
('Trying Your Luck', 0, 16, 10),
('Take It or Leave It', 0, 16, 11);

-- In Utero
INSERT INTO song (title, duration, album_id, track_num) VALUES
('Serve the Servants', 0, 17, 1),
('Scentless Apprentice', 0, 17, 2),
('Heart-Shaped Box', 0, 17, 3),
('Rape Me', 0, 17, 4),
('Frances Farmer Will Have Her Revenge on Seattle', 0, 17, 5),
('Dumb', 0, 17, 6),
('Very Ape', 0, 17, 7),
('Milk It', 0, 17, 8),
('Pennyroyal Tea', 0, 17, 9),
('Radio Friendly Unit Shifter', 0, 17, 10),
('tourette''s', 0, 17, 11),
('All Apologies', 0, 17, 12);


-- Cover Art-ovi za pocetak
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Dark_Side_of_the_Moon.png/960px-Dark_Side_of_the_Moon.png' WHERE title = 'The Dark Side of the Moon';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/a/a4/Pink_Floyd%2C_Wish_You_Were_Here_%281975%29.png' WHERE title = 'Wish You Were Here';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/b/ba/Radioheadokcomputer.png' WHERE title = 'OK Computer';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/0/02/Radioheadkida.png' WHERE title = 'Kid A';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg' WHERE title = 'Nevermind';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/The_Beatles_Abbey_Road_album_cover.jpg/500px-The_Beatles_Abbey_Road_album_cover.jpg' WHERE title = 'Abbey Road';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Zeppelin_IV.jpg/500px-Zeppelin_IV.jpg' WHERE title = 'Led Zeppelin IV';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/0/01/ZiggyStardust.jpg' WHERE title = 'The Rise and Fall of Ziggy Stardust';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/0/09/The_Strokes_-_Is_This_It_cover.png' WHERE title = 'Is This It';
UPDATE album SET album_cover = 'https://upload.wikimedia.org/wikipedia/en/e/e5/In_Utero_%28Nirvana%29_album_cover.jpg' WHERE title = 'In Utero';

SELECT * FROM album;

SELECT * FROM users;

SELECT * FROM artist;
DELETE FROM album WHERE id > 0;

SELECT album.id, album.title, artist.name 
FROM album 
JOIN artist ON album.artist_id = artist.id;

SELECT id, title, spotify_url FROM album WHERE id = 8;

SELECT title, spotify_url FROM album WHERE title = 'Is This It';

SELECT id, title FROM album;