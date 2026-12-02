import Icon from './Icon.jsx';
import useGoBack from '../hooks/useGoBack.js';

// Title row shown at the top of each page.
//   showBack - adds a back button that returns to the previous page
//   backTo   - where the back button goes if there is no previous page
//   actions  - optional buttons shown on the right (e.g. "Edit")
function PageHeader({ title, subtitle, showBack = false, backTo = '/', actions }) {
  const goBack = useGoBack(backTo);

  return (
    <div className="page-header">
      {showBack && (
        <button type="button" className="icon-btn" onClick={goBack} aria-label="Go back">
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
