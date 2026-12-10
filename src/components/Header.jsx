import { NavLink } from 'react-router';
import { useTheme } from '../context/ThemeContext.jsx';

const links = [['/', 'Home'], ['/about', 'About'], ['/contacts', 'Contacts']];

function getNavLinkClass({ isActive, isPending }) {
    if (isActive) return 'navigation__link navigation__link--active';
    if (isPending) return 'navigation__link navigation__link--pending';
    return 'navigation__link';
}

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <h1 className="header__title">Student Website</h1>
            <div className="header__controls">
                <nav className="navigation">
                    <ul className="navigation__list">
                        {links.map(([path, label]) => (
                            <li key={path}>
                                <NavLink to={path} end={path === '/'} className={getNavLinkClass}>{label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} aria-pressed={theme === 'dark'} onClick={toggleTheme}>
                    {theme === 'light' ? 'Dark' : 'Light'}
                </button>
            </div>
        </header>
    );
}
