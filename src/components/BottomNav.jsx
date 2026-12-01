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
          <Icon name="journeys" />
          Journeys
        </NavLink>

        <NavLink to="/trips/new" className="bottom-nav__add" aria-label="New journey">
          <Icon name="plus" size={26} />
        </NavLink>

        <NavLink to="/about" className="bottom-nav__link">
          <Icon name="about" />
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default BottomNav;
