import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { CiMusicNote1, CiHeart, CiBookmark } from "react-icons/ci";
import { FaChevronUp, FaChevronDown } from 'react-icons/fa';
import { RiHashtag } from "react-icons/ri";
import { FaRegClock } from "react-icons/fa";

import './AlbumPage.css';
import { HiHashtag } from 'react-icons/hi';

function AlbumPage() {
    const { id } = useParams();

    const [album, setAlbum] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:3000/albums/${id}`)
            .then(res => setAlbum(res.data))
            .catch(err => console.log(err));
    }, []);


    const [songs, setSongs] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:3000/songs/album/${id}`)
            .then(res => setSongs(res.data))
            .catch(err => console.log(err));
    }, []);

    const [rating, setRating] = useState(0);

    const increase = () => setRating(prev => Math.min(10, +(prev + 0.1).toFixed(1)));
    const decrease = () => setRating(prev => Math.max(0, +(prev - 0.1).toFixed(1)));

    if (!album) return <p>Loading...</p>;

    return (
        <div id='album-page-body'>
            <div className='cover-and-links'>
                <h3>"{album.title}" by {album.artist_name}</h3>
                <img id='album-cover' src={album.album_cover || 'https://placehold.co/150x150'} alt={album.title} />

                {/* TODO: Mozda da se ubaci kompleksniji spotify embed. */}
                <h4>Listen on Spotify: </h4>
                <iframe id='spotify-frame'
                    src={`https://open.spotify.com/embed/album/${album.spotify_url}`}
                    width="400"
                    height="152"
                    frameBorder="0"
                    allow="encrypted-media"
                    loading="eager"
                />

                <a href={album.pitchfork_url} target='_blank'>Read a Full Pitchfork Review</a>
            </div>

            <div className='song-container'>
                <table id='song-table'>
                    <thead>
                        <tr>
                            <th><RiHashtag/></th>
                            <th>Title</th>
                            <th><FaRegClock/></th>
                        </tr>
                    </thead>
                    <tbody>
                        {songs.map(song => (
                            <tr key={song.id}>
                                <td>{song.track_num}</td>
                                <td>{song.title}</td>
                                <td>{song.duration}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div id='user-activity-block'>
                <div id='listened-like-save'>
                    <section className='listened'>
                        <CiMusicNote1/>
                        <p>Listened</p>
                    </section>
                    <section className='like'>
                        <CiHeart/>
                        <p>Like</p>
                    </section>
                    <section className='save'>
                        <CiBookmark/>
                        <p>Save for later</p>
                    </section>
                </div>
                    
                <div id="rating-dial">
                    <p>Enter a rating:</p>
                    <FaChevronUp onClick={increase}/>
                    <span>{rating}</span>
                    <FaChevronDown onClick={decrease}/>
                    <button className='submit-rating' type='submit'>Submit</button> 
                </div>

                <div className='add'>
                    
                </div>
            </div>
        </div>

    );
}

export default AlbumPage;