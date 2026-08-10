import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <div className="navbar">
            <h4>Peak Music</h4>
            <Link to ="/">Login</Link> {/* ovo je login ili profil */}
            <Link to="/albums">Albums</Link>
            <Link to="/lists">Lists</Link>
            <input type="text" placeholder="Search..." />
        </div>
    );
}

export default Navbar;