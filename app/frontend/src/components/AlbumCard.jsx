import { Link } from "react-router-dom";
import './AlbumCard.css'

function AlbumCard({id, title, artist, cover}) {
    return (
        <Link to={`/albums/${id}`}>
            <div className="album-card">
                <img src={cover} alt={title} />
                <div className="title-artist">
                    <p>{title}</p>
                    <p>{artist}</p>
                </div>
            </div>
        </Link>
    );
}

export default AlbumCard;