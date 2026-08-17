import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <div className="navbar">
            <Link to="/"><h4 id='logo'>Peak Music</h4></Link>

            <section className=''></section>
            <Link to ="/">Login</Link> {/* ovo je login ili profil */}
            <Link to="/albums">Albums</Link>
            <Link to="/lists">Lists</Link>
            <input type="text" placeholder="Search..." />
        </div>
    );
}

export default Navbar;