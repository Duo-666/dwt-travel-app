import Icon from './Icon.jsx';
import { SORT_OPTIONS } from '../utils/tripList.js';

// Search box and sort menu above the journey list.
// It keeps no state of its own: the home page owns the values and passes them in.
function TripToolbar({ searchText, onSearchChange, sortBy, onSortChange }) {
  // The list is already filtered while typing, so Enter only closes the phone keyboard
  function handleSubmit(event) {
    event.preventDefault();
    document.activeElement?.blur();
  }

  return (
    <form className="trip-toolbar" role="search" onSubmit={handleSubmit}>
      <div className="trip-toolbar__search">
        <Icon name="search" size={18} />
        <input
          type="search"
          className="input"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search journeys"
          aria-label="Search journeys and places"
          enterKeyHint="search"
          autoComplete="off"
        />
      </div>

      <select
        className="input trip-toolbar__sort"
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        aria-label="Sort journeys"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </form>
  );
}

export default TripToolbar;
