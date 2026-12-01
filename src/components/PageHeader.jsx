import { useNavigate } from 'react-router';
import Icon from './Icon.jsx';

// Title row shown at the top of each page.
//   showBack - adds a back button that returns to the previous page
//   actions  - optional buttons shown on the right (e.g. "Edit")
function PageHeader({ title, subtitle, showBack = false, actions }) {
  const navigate = useNavigate();

  return (
    <div className="page-header">
      {showBack && (
        <button type="button" className="icon-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <Icon name="back" />
        </button>
      )}
      <div className="page-header__text">
        <h1>{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </div>
  );
}

export default PageHeader;
