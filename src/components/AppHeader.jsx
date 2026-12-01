import { Link } from 'react-router';
import InkSeal from './InkSeal.jsx';

// Sticky top bar with the logo. Tapping the logo always returns to the home page.
function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link to="/" className="brand" aria-label="Inkpath home">
          <InkSeal size={34} />
          <span className="brand__name">Inkpath</span>
          <span className="brand__sub">墨行</span>
        </Link>
      </div>
    </header>
  );
}

export default AppHeader;
