import PageHeader from '../components/PageHeader.jsx';
import BackupPanel from '../components/BackupPanel.jsx';
import InstallCard from '../components/InstallCard.jsx';
import InkSeal from '../components/InkSeal.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// About page: explains the app and offers backup export / import.
function AboutPage() {
  useDocumentTitle('About');

  return (
    <>
      <PageHeader title="About" />

      <div className="about-intro">
        <InkSeal size={96} />
        <div>
          <h2>
            Inkpath <span className="brush about-intro__cn">墨行</span>
          </h2>
          <p className="muted">
            “Ink path”: a travel journal in the spirit of Chinese ink-wash painting. Each journey is a
            scroll, and every place you visit is another stroke of ink.
          </p>
        </div>
      </div>

      <InstallCard />

      <h2 className="section-title">What it does</h2>
      <ul className="feature-list">
        <li>Keep journeys with dates, a description and a cover photo</li>
        <li>Add the places you visit, with notes, photos and GPS location</li>
        <li>See your route on a map, with distance and photo totals</li>
        <li>Search and sort your journeys, and share them with friends</li>
        <li>Works offline and can be installed on your phone</li>
      </ul>

      <BackupPanel />

      <h2 className="section-title">Privacy</h2>
      <p className="muted">
        Your journeys, photos and locations are saved only on this device, in your browser's local
        database (IndexedDB). There is no account or server, and nothing is sent to anyone unless you
        share or export it yourself. The map background is loaded from OpenStreetMap, which can see
        which area of the map you are looking at.
      </p>
    </>
  );
}

export default AboutPage;
