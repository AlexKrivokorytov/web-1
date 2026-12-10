import { Outlet, useLocation, useMatch } from 'react-router';
import Header from '../components/Header.jsx';
import Sidenav from '../components/Sidenav.jsx';
import Footer from '../components/Footer.jsx';

export default function RootLayout() {
    const { state } = useLocation();
    const about = useMatch('/about');
    const contacts = useMatch('/contacts');
    const page = about ? 'about' : contacts ? 'contacts' : 'home';

    return (
        <div className="layout">
            <Header />
            <Sidenav page={page} />
            <main className="main">
                {state?.message && <p role="status">{state.message}</p>}
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
