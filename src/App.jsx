import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Sidenav from './components/Sidenav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contacts from './pages/Contacts.jsx';

export default function App() {
    const location = useLocation();
    const navigate = useNavigate();
    const requestedPage = location.pathname.slice(1) || 'home';
    const currentPage = ['home', 'about', 'contacts'].includes(requestedPage) ? requestedPage : 'home';
    const theme = useSelector((state) => state.theme.mode);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <div className="layout">
            <Header activePage={currentPage} onNavigate={navigate} />
            <Sidenav page={currentPage} />
            <main className="main">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}
