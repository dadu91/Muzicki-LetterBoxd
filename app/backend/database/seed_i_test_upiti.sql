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



SELECT * FROM album;

SELECT * FROM artist;
DELETE FROM album WHERE id > 0;

SELECT album.id, album.title, artist.name 
FROM album 
JOIN artist ON album.artist_id = artist.id;