import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../features/theme/themeSlice.js';

const links = [['home', 'Home'], ['about', 'About'], ['contacts', 'Contacts']];

export default function Header({ activePage, onNavigate }) {
    const theme = useSelector((state) => state.theme.mode);
    const dispatch = useDispatch();

    const go = (event, page) => {
        event.preventDefault();
        onNavigate(page);
    };

    return (
        <header className="header">
            <h1 className="header__title">Student Website</h1>
            <div className="header__controls">
                <nav className="navigation">
                    <ul className="navigation__list">
                        {links.map(([page, label]) => (
                            <li key={page}>
                                <a className={`navigation__link${activePage === page ? ' navigation__link--active' : ''}`} href={page === 'home' ? '/' : `/${page}`} onClick={(event) => go(event, page === 'home' ? '/' : `/${page}`)}>{label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} aria-pressed={theme === 'dark'} onClick={() => dispatch(toggleTheme())}>
                    {theme === 'light' ? 'Dark' : 'Light'}
                </button>
            </div>
        </header>
    );
}
