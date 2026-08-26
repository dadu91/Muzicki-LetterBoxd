import { Link } from 'react-router-dom';

function ArtistCard({ id, name, picture }) {
    return (
        <Link to={`/artists/${id}`}>
            <div className="card artist">
                <img src={picture || 'https://placehold.co/150x150'} alt={name}/>
                <p>{name}</p>
            </div>
        </Link>
    );
}

export default ArtistCard;