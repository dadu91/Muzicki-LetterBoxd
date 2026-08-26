import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import AlbumCard from "../components/AlbumCard";
import { useEffect, useState } from "react";
import axios from 'axios';
import './HomePage.css';

function HomePage() {
    const [albums, setAlbums] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/albums/sorted?order=year&sort=DESC')
            .then(res => setAlbums(res.data))
            .catch(err => console.log(err));
    }, [])

    return (
        <div className="home-page">
            <section className="newest">
                <h2 className="section-title">Newest Albums</h2>
                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={5}
                    slidesPerView={5}
                    slidesPerGroup={5}
                >
                    {albums.map(album => (
                        <SwiperSlide key={album.id}>
                            <AlbumCard
                                id={album.id}
                                title={album.title}
                                artist={album.artist_name}
                                cover={album.album_cover}
                                release_year={album.release_year}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            <section className="popular">
                <h2 className="section-title">Most Popular</h2>
                <div className="albums-grid">
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        spaceBetween={5}
                        slidesPerView={5}
                        slidesPerGroup={5}
                    >
                        {albums.map(album => (
                            <SwiperSlide key={album.id}>
                                <AlbumCard
                                    id={album.id}
                                    title={album.title}
                                    artist={album.artist_name}
                                    cover={album.album_cover}
                                    release_year={album.release_year}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </div>
    );
}

export default HomePage;