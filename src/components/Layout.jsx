import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import InkFilters from './InkFilters.jsx';
import AppHeader from './AppHeader.jsx';
import BottomNav from './BottomNav.jsx';
import AppStatus from './AppStatus.jsx';
import OfflineBar from './OfflineBar.jsx';

// Shared frame for every page: header on top, page content in the middle, tab bar at the bottom.
// <Outlet /> is where React Router renders the page that matches the current URL.
function Layout() {
  const { pathname } = useLocation();

  // When the user moves to another page, start it from the top instead of
  // keeping the scroll position of the previous page.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <InkFilters />
      <AppHeader />
      <OfflineBar />
      <main className="app-main">
        <Outlet />
      </main>
      <AppStatus />
      <BottomNav />
    </div>
  );
}

export default Layout;
