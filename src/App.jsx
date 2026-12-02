import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import TripDetailPage from './pages/TripDetailPage.jsx';
import TripFormPage from './pages/TripFormPage.jsx';
import StopFormPage from './pages/StopFormPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// All routes of the app in one place.
// Every page is nested inside <Layout>, so they all share the header and bottom navigation.
//   ":tripId" is a URL parameter: /trips/3 shows journey 3.
//   "trips/new" is matched before "trips/:tripId", because React Router ranks
//   fixed paths above dynamic ones, so "new" is never read as a journey id.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="trips/new" element={<TripFormPage />} />
        <Route path="trips/:tripId" element={<TripDetailPage />} />
        <Route path="trips/:tripId/edit" element={<TripFormPage />} />
        <Route path="trips/:tripId/stops/new" element={<StopFormPage />} />
        <Route path="trips/:tripId/stops/:stopId/edit" element={<StopFormPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
