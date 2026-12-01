import { Link } from 'react-router';
import InkSeal from './InkSeal.jsx';

// Sticky top bar with the seal logo. Tapping it always returns to the home page.
function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link to="/" className="brand" aria-label="Inkpath home">
          <InkSeal size={36} label="" />
          <span className="brand__name">Inkpath</span>
        </Link>
      </div>
    </header>
  );
}

export default AppHeader;
