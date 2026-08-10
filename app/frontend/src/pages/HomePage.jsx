import { Link } from "react-router-dom";
import AlbumCard from "../components/AlbumCard";
import { useEffect, useState } from "react";
import axios from 'axios';

function HomePage() {
    const [albums, setAlbums] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/albums')
            .then(res => setAlbums(res.data))
            .catch(err => console.log(err));
    }, [])

    return (
        <div className="home-page">
            <section className="newest">
                <h2>Newest Albums</h2>
                <div className="albums-grid">
                    {albums.map(album => (
                        <AlbumCard
                            key={album.id}
                            id={album.id}
                            title={album.title}
                            artist={album.artist_name}
                            cover={album.album_cover}
                        />
                    ))}
                </div>
            </section>

            <section className="popular">
                <h2>Most Popular</h2>
                <div className="albums-grid">
                    {/* AlbumCard komponente idu ovdje */}
                </div>
            </section>
        </div>
    );
}

export default HomePage;