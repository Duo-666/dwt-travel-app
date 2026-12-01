import { NavLink } from 'react-router';
import Icon from './Icon.jsx';

// Bottom tab bar for one-handed use on a phone.
// NavLink adds the "active" class automatically when its route matches the current URL.
function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <div className="bottom-nav__inner">
        {/* "end" makes "/" active only on the home page, not on every page under it */}
        <NavLink to="/" end className="bottom-nav__link">
          <Icon name="journeys" size={26} />
          Journeys
        </NavLink>

        {/* The "new journey" button is drawn as a small seal stamp with a plus */}
        <NavLink to="/trips/new" className="bottom-nav__add" aria-label="New journey">
          <svg width="60" height="60" viewBox="0 0 100 100" aria-hidden="true">
            <g filter="url(#ink-worn)">
              <rect x="6" y="6" width="88" height="88" rx="10" fill="#a8322a" />
              <path d="M50 28v44M28 50h44" stroke="#f3ede1" strokeWidth="8" strokeLinecap="round" />
            </g>
          </svg>
        </NavLink>

        <NavLink to="/about" className="bottom-nav__link">
          <Icon name="about" size={26} />
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default BottomNav;
