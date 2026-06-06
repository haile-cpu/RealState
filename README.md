# Radiant Real Estate

A modern, responsive real estate landing page built with React and Vite. The project turns a static UI reference into an interactive property sales experience with real copy, reusable components, search filters, category tabs, property cards, testimonials, and a contact workflow.

## Features

- Responsive real estate landing page inspired by the provided UI design
- Interactive property search by location, property type, and price range
- Dynamic category filtering for all, residential, commercial, and apartment listings
- Reusable React sections for hero, search, properties, services, network map, testimonials, and footer
- Working call-to-action buttons, section links, book tour flow, and email form feedback
- Interactive testimonial carousel and global network map pins
- Clean, scalable CSS with mobile-first breakpoint support
- Production build powered by Vite

## Tech Stack

- React
- Vite
- Lucide React icons
- CSS3

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app in your browser:

```text
http://127.0.0.1:5173
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
.
|-- index.html
|-- package.json
|-- package-lock.json
|-- original-52cc1154de52b3c703bcd3013b5219c0.webp
|-- src
|   |-- main.jsx
|   `-- styles.css
`-- dist
```

## Main Components

- `Header` - Brand, navigation, and sign-up action
- `Hero` - Main sales message, trust signal, and primary CTA
- `SearchPanel` - Functional filters for property discovery
- `Properties` - Dynamic listing grid with category tabs
- `PropertyCard` - Reusable listing card with details and tour action
- `Services` - Trust and support benefits
- `Network` - Interactive international market section
- `Testimonials` - Customer story carousel
- `Footer` - Contact form, address, and social links

## Customization

Property data is stored in `src/main.jsx` inside the `properties` array. Update that array to add real listings, prices, categories, and images.

Global styling, layout, spacing, colors, and responsive behavior are handled in `src/styles.css`.

## Notes

The original WebP file is kept in the project as the UI design reference. The live page uses real React components and external property imagery so the interface is functional instead of being a static screenshot.
