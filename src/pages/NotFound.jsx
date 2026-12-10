import { Link, useLocation } from 'react-router';

export default function NotFound() {
    const { pathname } = useLocation();

    return (
        <>
            <h2>404 — Page not found</h2>
            <p>No page matches <code>{pathname}</code>.</p>
            <Link to="/">Back to Home</Link>
        </>
    );
}
