# UrbanLease — Real Estate Rental UI

UrbanLease is a React frontend prototype for browsing rental homes and villa listings. It includes a landing page, property listing and detail views, and About, Contact, and Terms & Conditions pages. Property data is currently static and stored in `project/src/villas.js`; this repository does not include a backend or a booking system.

## Features

- Responsive landing page with featured rentals, regions, property features, hosting, about, and contact sections
- Property listing cards with location, capacity, room details, and daily rates
- Individual property detail pages at `/villa/:id`
- Client-side navigation between site pages
- Local image assets for the property and marketing pages

## Tech stack

- React 18
- Vite 5
- React Router DOM
- React Icons
- JavaScript, JSX, and CSS

## Getting started

The app lives in the `project/` directory. You need Node.js and npm installed.

```bash
cd project
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

Run these from `project/`:

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project structure

```text
project/
├── public/                 # Property and page images
├── src/
│   ├── components/          # Route-level pages and shared navigation/footer
│   ├── SubComponents/       # Sections assembled on the homepage
│   ├── App.jsx              # Routes and shared site layout
│   ├── App.css              # Global and page styling
│   ├── main.jsx             # React entry point
│   └── villas.js            # Static sample property listings
├── index.html
├── package.json
└── vite.config.js
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/aboutus` | About UrbanLease |
| `/contact` | Contact |
| `/termsandconditions` | Terms & Conditions |
| `/villas` | Property listings |
| `/villa/:id` | Property details |

## Current limitations

Listings are hard-coded in `project/src/villas.js`; there is no API, persistence, authentication, or booking workflow. The contact and host sections are presentation UI and do not submit data to a service.
