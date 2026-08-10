import { Link } from "react-router-dom";

function AlbumCard({id, title, artist, cover}) {
    return (
        <Link to={`/albums/${id}`}>
            <div>
                <img src={cover} alt={title} />
                <p>{title}</p>
                <p>{artist}</p>
            </div>
        </Link>
    );
}

export default AlbumCard;