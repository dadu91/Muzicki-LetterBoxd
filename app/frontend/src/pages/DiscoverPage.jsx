import axios from "axios";
import Select from "react-select";
import './DiscoverPage.css';
import { IoIosSearch } from "react-icons/io";
import { useEffect, useState } from "react";

import AlbumCard from '../components/AlbumCard';
import ArtistCard from "../components/ArtistCard";

function DiscoverPage() {
    const [genres, setGenres] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/genres')
            .then(res => setGenres(res.data.map(g => ({ value: g.name, label: g.name }))))
            .catch(err => console.log(err));
    }, [])

    function fetchAlbums(genres = '', year = undefined, sortOption = undefined) {
        axios.get('http://localhost:3000/albums/filtered', {
            params: { genres, year, sortOption }
        })
        .then(res => {
            setResults(res.data);
            setArtists([...new Map(res.data.map(a => [a.artist_id, a])).values()]);
        })
        .catch(err => console.log(err));
    }

    useEffect(() => {
        fetchAlbums();
    }, []);

    const [selectedDecade, setSelectedDecade] = useState('');
    const [sortOption, setSortOption] = useState('');

    const decadeOptions = [
        { value: 1920, label: '1920s' },
        { value: 1930, label: '1930s' },
        { value: 1940, label: '1940s' },
        { value: 1950, label: '1950s' },
        { value: 1960, label: '1960s' },
        { value: 1970, label: '1970s' },
        { value: 1980, label: '1980s' },
        { value: 1990, label: '1990s' },
        { value: 2000, label: '2000s' },
        { value: 2010, label: '2010s' },
        { value: 2020, label: '2020s' },
    ];

    const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'best_rated', label: 'Best Rated' },
    { value: 'worst_rated', label: 'Worst Rated' },
    { value: 'popular', label: 'Most Popular' },
];

    const [activeTab, setActiveTab] = useState('albums');

    const [results, setResults] = useState([]);
    function handleFind(e) {
        console.log('handleFind called');
        e.preventDefault(); 
        const genreValues = selectedGenres.map(g => g.value).join(',');
        const decadeValue = selectedDecade.value;

        axios.get('http://localhost:3000/albums/filtered', {
            params: {
                genres: genreValues,
                year: decadeValue,
                sortOption: sortOption?.value
            }
        })
            .then(res => {
                console.log(res.data);
                setResults(res.data);
                setArtists([...new Map(res.data.map(a => [a.artist_id, a])).values()]);
            })
            .catch(err => {
                console.log(err.response?.data);
                console.log(err);
            });
    }

    const [artists, setArtists] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    function handleSearch() {
        const query = searchQuery; // useState za input vrijednost
    
        Promise.all([
            axios.get(`http://localhost:3000/albums/search?title=${query}`),
            axios.get(`http://localhost:3000/artists/search?name=${query}`)
        ]).then(([albumsRes, artistsRes]) => {
            setResults(albumsRes.data);
            setArtists(artistsRes.data.map(a => ({
                artist_id: a.id,
                artist_name: a.name,
                artist_picture: a.picture
            })));
        }).catch(err => console.log(err));
    }

    return (
        <div className="dicover-body">
            <section className="filter-section">

                <form id="filter-form">
                    <h4>Browse By:</h4>
                    <Select
                        id="genre"
                        className="select-box"
                        isMulti
                        isOptionDisabled={() => selectedGenres.length >= 3}
                        options={genres}
                        value={selectedGenres}
                        onChange={setSelectedGenres}
                        placeholder="Select Genre(s)"
                    />
                    <Select
                        id="decade"
                        className="select-box"
                        options={decadeOptions}
                        value={selectedDecade}
                        onChange={setSelectedDecade}
                        placeholder="Select Year"
                    />
                    <Select
                        id="sort-option"
                        className="select-box"
                        options={sortOptions}
                        value={sortOption}
                        onChange={setSortOption}
                        placeholder="Sort Options"
                    />

                    <button id="filter-btn" type="button" onClick={handleFind}>Find</button>
                </form>

                <div className="search-container discover">
                    <h4>Find An Album / Artist</h4>
                    <IoIosSearch className="search-icon" onClick={handleSearch}/>
                    <input type="text" placeholder="Search..." onChange={e => setSearchQuery(e.target.value)}/>
                </div>

                <div className="tabs">
                    <button
                        className={activeTab === 'albums' ? 'active' : ''}
                        onClick={() => setActiveTab('albums')}
                    >Albums</button>
                    <button
                        className={activeTab === 'artists' ? 'active' : ''}
                        onClick={() => setActiveTab('artists')}
                    >Artists</button>
                </div>
            </section>

            <section className="filter-result">
                {activeTab === 'albums' && <h3>Albums Found:</h3>}
                {activeTab === 'artists' && <h3>Artists Found:</h3>}
                <hr />
                {activeTab === 'albums' && (
                    <div className="all-albums">
                        {results.map(album => (
                            <AlbumCard
                                key={album.id}
                                id={album.id}
                                title={album.title}
                                artist={album.artist_name}
                                cover={album.album_cover}
                                release_year={album.release_year}
                            />
                        ))}
                    </div>
                )}
                {activeTab === 'artists' && (
                    <div className="all-artists">
                        {artists.map(artist => (
                            <ArtistCard
                                key={artist.artist_id}
                                id={artist.artist_id}
                                picture={artist.artist_picture} 
                                name={artist.artist_name}
                            />
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
}

export default DiscoverPage;