create database if not exists peak_music_db;
use peak_music_db;

create table users (
	id int auto_increment primary key,
	username varchar(50) unique not null,
    email varchar(50) unique not null, 
    password varchar(200) not null,
    role enum('admin', 'user') default 'user' not null
);

create table artist (
	id int auto_increment primary key,
    name varchar(50) unique not null,
    description text,
    picture varchar(255)
);

create table genre (
	id int auto_increment primary key,
    name varchar(50) unique not null
);

create table album (
	id int auto_increment primary key,
    artist_id int, 
    title varchar(80),
    release_year year,
    album_cover varchar(255),
    foreign key (artist_id) references artist(id)
);

create table album_genre (
	album_id int,
    genre_id int,
    primary key (album_id, genre_id),
    foreign key (album_id) references album(id),
    foreign key (genre_id) references genre(id)
);

create table song (
	id int auto_increment primary key,
	title varchar(50) not null,
    duration int not null,
    album_id int,
    track_num int,
    foreign key (album_id) references album(id)
);

create table album_rating (
	album_id int,
    user_id int,
    rating int,
    comment text,
    primary key (album_id, user_id), 
    foreign key (album_id) references album(id),
    foreign key (user_id) references users(id)
);

create table listened_albums (
	album_id int,
    user_id int,
    listened_at timestamp default current_timestamp,
    primary key (album_id, user_id), 
    foreign key (album_id) references album(id),
    foreign key (user_id) references users(id)
);

create table mark (
	id int auto_increment primary key,
    name varchar(30)
);

create table song_mark (
	song_id int,
    user_id int, 
    mark_id int,
    primary key (song_id, user_id, mark_id),
	foreign key (song_id) references song(id),
    foreign key (user_id) references users(id),
    foreign key (mark_id) references mark(id)
);

create table lists (
	id int auto_increment primary key,
	user_id int,
    title varchar(80),
    description text,
    foreign key (user_id) references users(id)
);

create table list_album (
	list_id int,
    album_id int,
    primary key (list_id, album_id),
    foreign key (list_id) references lists(id),
    foreign key (album_id) references album(id)
);

create table follow (
	follower_id int,
    followed_id int,
    primary key (follower_id, followed_id),
    foreign key (follower_id) references users(id),
    foreign key (followed_id) references users(id)
);