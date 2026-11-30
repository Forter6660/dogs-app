import { NavLink } from 'react-router';
import './TopNav.css';

export const TopNav = () => {
    return (
        <nav className="top-nav">
            <NavLink to="/" className="logo">
                DogApp
            </NavLink>

            <ul className="nav-links">
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/dogs">Dogs</NavLink>
                </li>
            </ul>
        </nav>
    );
};