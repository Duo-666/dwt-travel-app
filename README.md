# Inkpath 墨行

A travel journal for your phone, in the style of a Chinese ink-wash painting.
Inkpath is an installable Progressive Web App (PWA) built with **React JS** for the
COMP10013 Dynamic Web Technologies coursework (CW01).

**Live app:** https://inkpath-navy.vercel.app

| Welcome | Journeys | Route map |
| :-: | :-: | :-: |
| <img src="docs/screenshots/welcome.jpg" width="240" alt="Welcome page with an ink-wash landscape and a poem" /> | <img src="docs/screenshots/journeys.jpg" width="240" alt="List of journeys with search and sort" /> | <img src="docs/screenshots/route-map.jpg" width="240" alt="Map with three numbered places joined by a line" /> |

## Contents

- [Purpose](#purpose)
- [Features](#features)
- [Device APIs](#device-apis)
- [Technologies](#technologies)
- [Installation and running](#installation-and-running)
- [Installing the app on a phone](#installing-the-app-on-a-phone)
- [How to use it](#how-to-use-it)
- [Project structure](#project-structure)
- [How data is stored](#how-data-is-stored)
- [Offline support](#offline-support)
- [Build and deployment](#build-and-deployment)
- [Known limitations](#known-limitations)
- [Credits](#credits)

## Purpose

Travellers take many photos but quickly forget where and when each one was taken. Inkpath keeps
the place, the date, the photo and the story together, and draws each journey as a route on a map.

It is made for use while travelling, often without a good connection. The app opens offline,
everything is saved on the device, and no account is needed.

## Features

- **Journeys:** create, view, edit and delete journeys with dates, a description and a cover photo
- **Places:** create, view, edit and delete the places of a journey, shown as a timeline by day
- **Location:** save the current GPS position of a place, or type the coordinates
- **Photos:** up to six photos for each place, taken with the camera or chosen from the gallery
- **Route map:** numbered places joined in travel order
- **Statistics:** number of places and photos, and the straight-line distance of the route
- **Search and sort:** search by journey, destination, description or place name; four sort orders
- **Sharing:** send a summary and the photos of a journey to another app
- **Backup:** export everything to one JSON file and import it on another device
- **Installable and offline:** works like a native app, with a message when an update is ready

## Device APIs

| API | What it is used for | If it is not available |
| --- | --- | --- |
| **Geolocation** (`navigator.geolocation`) | Fills in the position of a place and shows its accuracy | Explains the problem; coordinates can be typed by hand |
| **Camera** (`<input type="file" capture>`) | Opens the back camera for a place or cover photo | A normal file picker opens |
| **Web Share** (`navigator.share`) | Opens the share menu of the device, with photos | The text is copied to the clipboard |

Location is requested only after the user presses the button, never automatically.

## Technologies

| Technology | Role |
| --- | --- |
| [React 18](https://react.dev/) (JavaScript) | User interface, function components and Hooks |
| [Vite 5](https://vite.dev/) | Development server and production build |
| [React Router 7](https://reactrouter.com/) | Pages with their own URLs |
| [Dexie 4](https://dexie.org/) | Access to IndexedDB, with live queries for React |
| [Leaflet](https://leafletjs.com/) and [React Leaflet](https://react-leaflet.js.org/) | Interactive map |
| [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) (Workbox) | Web app manifest and service worker |
| GitHub Actions and [Vercel](https://vercel.com/) | Automatic build check and deployment |

The design is plain CSS, and the ink effects are SVG filters. No UI framework is used.

## Installation and running

### Requirements

- [Node.js](https://nodejs.org/) **20.19 or later** (includes npm)
- [Git](https://git-scm.com/)

### Run in development

```bash
git clone https://github.com/Duo-666/dwt-travel-app.git
cd dwt-travel-app
npm install
npm run dev
```

Open http://localhost:5173. No API keys or environment variables are needed.

### Run the production version

The service worker exists only in the production build, so use this to test installing and offline use:

```bash
npm run build
npm run preview
```

Open http://localhost:4173.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production version into `dist/` |
| `npm run preview` | Serve the production build locally |

> **Testing on a phone:** use the live app. Browsers allow location and service workers only on
> `https://` pages or `localhost`, so they do not work through the computer's network address.

## Installing the app on a phone

Open https://inkpath-navy.vercel.app, then:

- **Android (Chrome):** press **Install** on the home page, or open the menu and choose to install the app
- **iPhone (Safari):** tap **Share**, then **Add to Home Screen**
- **Computer (Edge or Chrome):** press the install icon in the address bar

On an iPhone, install the app first and then add journeys, because the installed app and Safari may
keep separate data.

## How to use it

1. Press the red **+** seal to begin a journey. Enter a name, a destination and a start date.
2. Open the journey and press **Add a place**.
3. Press **Use my current location** and **Take photo**, write a note, and save.
4. Add more places to see the route on the map and the distance.
5. Tap a place to edit or delete it. Use the brush and bin icons to edit or delete the journey.
6. Press **Share journey** to send it to a friend.
7. Make a backup now and then: **About → Export backup**.

## Project structure

```
src/
├── main.jsx        Starts React and the router
├── App.jsx         All routes
├── index.css       Theme and styles
├── pages/          One component per screen
├── components/     Reusable parts: forms, cards, map, dialogs, ink artwork
├── hooks/          Custom Hooks: live data, forms, GPS, sharing, installing
├── db/             Database schema and all reads and writes
├── utils/          Plain functions: validation, dates, distance, images, backup
└── assets/fonts/   Brush font for the Chinese characters
public/             App icons
.github/workflows/  GitHub Actions build check
vite.config.js      Vite and PWA settings
vercel.json         Hosting settings
```

Each layer has one job. Pages combine components and Hooks, and every read or write goes through the
functions in `db/`, so no other folder uses the database directly.

### Routes

| URL | Page |
| --- | --- |
| `/` | All journeys |
| `/trips/new` | New journey |
| `/trips/:tripId` | One journey with its map and places |
| `/trips/:tripId/edit` | Edit a journey |
| `/trips/:tripId/stops/new` | Add a place |
| `/trips/:tripId/stops/:stopId/edit` | Edit or delete a place |
| `/about` | About, backup and privacy |

## How data is stored

Data is saved in **IndexedDB**, in a database called `inkpath` with three tables:

| Table | Fields |
| --- | --- |
| `trips` | `id`, `name`, `destination`, `startDate`, `endDate`, `description`, `coverPhoto`, `createdAt`, `updatedAt` |
| `stops` | `id`, `tripId`, `title`, `note`, `date`, `lat`, `lng`, `accuracy`, `createdAt`, `updatedAt` |
| `photos` | `id`, `stopId`, `tripId`, `type`, `data` |

- `tripId` links each place to its journey. Deleting a journey also deletes its places and
  photos, in one transaction.
- Photos are resized to at most 1600 pixels. Resizing also removes hidden data such as the GPS position
  inside the original photo.
- Photos are stored as raw bytes (`ArrayBuffer`) and turned into image files (Blobs) when they are shown,
  because iPhones sometimes fail to read Blobs back from IndexedDB. Photos of places have their own table,
  so editing the text of a place never writes its photos again.
- The database has a version number. Data saved by an older version is upgraded when the app opens.
- Live queries update the screen whenever the data changes.
- Only small preferences, such as the sort order, use `localStorage` or `sessionStorage`.

**Privacy:** there is no account or server. Data leaves the device only when the user shares or exports
it. The map background comes from OpenStreetMap, which can see which area is being viewed.

## Offline support

The service worker saves the whole app on the first visit, so every page opens without a connection,
and journeys can still be created, edited and deleted. Map images that were already viewed are kept
for up to 30 days (300 images at most). In new areas the route is still drawn, without a background.

When a new version is available, the app shows a message. It updates when the user presses **Update**, or
the next time the app is opened after being fully closed. It never reloads by itself while in use.

## Build and deployment

- **GitHub Actions** (`.github/workflows/build.yml`) installs and builds the project on every push and
  pull request, and checks that the files needed for installing the app were created.
- **Vercel** deploys every push to `main`. `vercel.json` sends page URLs such as `/trips/3` to
  `index.html`, so links and page refreshes work.

## Known limitations

- Journeys are stored on one device and are not synchronised. Use the backup to move them.
- Clearing the browser's site data deletes the journeys.
- Distance is measured in a straight line between places, not along roads.
- Some apps accept only the photos or only the text of a shared journey.

## Credits

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Fonts: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and
  [Ma Shan Zheng](https://fonts.google.com/specimen/Ma+Shan+Zheng), both under the SIL Open Font License
- Poem on the home page: Wang Wei (王维), Tang dynasty
