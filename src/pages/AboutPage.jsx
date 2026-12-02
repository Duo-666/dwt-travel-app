import PageHeader from '../components/PageHeader.jsx';
import InstallCard from '../components/InstallCard.jsx';
import InkSeal from '../components/InkSeal.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// About page: explains the app. Backup export / import will be added here in step 10.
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
        <li>Works offline and can be installed on your phone</li>
        <li>Everything is stored only on this device</li>
      </ul>

      <h2 className="section-title">Privacy</h2>
      <p className="muted">
        Your journeys, photos and locations never leave your phone. They are saved in your browser's
        local database (IndexedDB), and there is no account or server.
      </p>
    </>
  );
}

export default AboutPage;
