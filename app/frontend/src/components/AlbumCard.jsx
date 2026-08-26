import { Link } from "react-router-dom";
import './AlbumCard.css'

function AlbumCard({id, title, artist, cover, release_year}) {
    return (
        <Link to={`/albums/${id}`}>
            <div className="card album">
                <img src={cover} alt={title} />
                <div className="title-artist">
                    <p>{title}</p>
                    <p>{artist}</p>
                    <p>{release_year}</p>
                </div>
            </div>
        </Link>
    );
}

export default AlbumCard;