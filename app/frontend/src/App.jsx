import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import './App.css';
import HomePage from './pages/HomePage';
import AlbumPage from './pages/AlbumPage';

function App() {
    return (
        <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path="/" element={<HomePage/>} />
                <Route path="/albums" element={<div>Albums</div>}/>
                <Route path="/lists" element={<div>Lists</div>}/>
                <Route path="/login" element={<div>Login</div>}/>
                <Route path="/albums/:id" element={<AlbumPage/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App
