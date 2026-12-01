import { useNavigate } from 'react-router';
import Icon from './Icon.jsx';

// Title row shown at the top of each page, with an optional back button.
function PageHeader({ title, subtitle, showBack = false }) {
  const navigate = useNavigate();

  return (
    <div className="page-header">
      {showBack && (
        <button type="button" className="icon-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <Icon name="back" />
        </button>
      )}
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}

export default PageHeader;
