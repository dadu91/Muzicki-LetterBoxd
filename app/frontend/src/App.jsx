import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import './App.css';
import HomePage from './pages/HomePage';
import AlbumPage from './pages/AlbumPage';
import DiscoverPage from './pages/DiscoverPage';

function App() {
    return (
        <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path="/" element={<HomePage/>} />
                <Route path="/discover" element={<DiscoverPage/>}/>
                <Route path="/lists" element={<div>Lists</div>}/>
                <Route path="/register" element={<div>Create Account</div>}/>
                <Route path="/albums/:id" element={<AlbumPage/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App
