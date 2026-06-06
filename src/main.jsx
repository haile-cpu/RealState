import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  ChevronDown,
  CircleDollarSign,
  Headphones,
  Home,
  KeyRound,
  LockKeyhole,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import './styles.css';

const propertyTypes = ['All homes', 'House', 'Condo', 'Apartment', 'Commercial'];
const locations = ['All locations', 'Alberta', 'Calgary', 'Manitoba', 'Toronto'];
const priceRanges = ['Any price', 'Under $275k', '$275k - $350k', '$350k+'];
const categories = ['All', 'Residential', 'Commercial', 'Apartment'];

const properties = [
  {
    title: 'Skyline Residence',
    city: 'Alberta, CA',
    location: 'Alberta',
    price: 250000,
    beds: 3,
    baths: 2,
    size: '1,065 sqft',
    type: 'House',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Glass Tower Suite',
    city: 'Calgary, CA',
    location: 'Calgary',
    price: 325000,
    beds: 4,
    baths: 3,
    size: '1,420 sqft',
    type: 'Condo',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Parkview Apartment',
    city: 'Manitoba, CA',
    location: 'Manitoba',
    price: 285000,
    beds: 3,
    baths: 2,
    size: '1,180 sqft',
    type: 'Apartment',
    category: 'Apartment',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Urban Retail Loft',
    city: 'Toronto, CA',
    location: 'Toronto',
    price: 410000,
    beds: 0,
    baths: 2,
    size: '1,760 sqft',
    type: 'Commercial',
    category: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  },
];

const services = [
  {
    icon: ShieldCheck,
    title: 'Certified Platform',
    body: 'Every listing is reviewed by local market specialists before it reaches your shortlist.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    body: 'Our advisors help with tours, offers, paperwork, and closing questions seven days a week.',
  },
  {
    icon: LockKeyhole,
    title: 'Secure Transactions',
    body: 'Verified agents, clear documentation, and protected buyer journeys keep each move confident.',
  },
  {
    icon: CircleDollarSign,
    title: 'Friendly Budget',
    body: 'Compare homes by total monthly cost, neighborhood value, and long-term investment upside.',
  },
];

const stats = [
  ['15+', 'Market Partners'],
  ['90+', 'Projects Done'],
  ['100+', 'Awards Won'],
];

const testimonials = [
  {
    quote:
      'Radiant helped us move from browsing listings to owning the right home in six weeks. The pricing advice saved us from overpaying.',
    name: 'Smith Decoster',
    role: 'Home Buyer',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
  },
  {
    quote:
      'Their team staged, marketed, and negotiated our property like a premium launch. We sold above asking with clean terms.',
    name: 'Truma Bailey',
    role: 'Seller',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
  },
  {
    quote:
      'As an investor, I needed numbers and neighborhood context. Radiant gave me both, then managed every viewing around my schedule.',
    name: 'Daniel Kojo',
    role: 'Investor',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
  },
];

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function matchesPrice(property, priceRange) {
  if (priceRange === 'Under $275k') return property.price < 275000;
  if (priceRange === '$275k - $350k') return property.price >= 275000 && property.price <= 350000;
  if (priceRange === '$350k+') return property.price > 350000;
  return true;
}

function Button({ children, variant = 'dark', className = '', type = 'button', ...props }) {
  return (
    <button className={`btn btn-${variant} ${className}`.trim()} type={type} {...props}>
      {children}
    </button>
  );
}

function Header({ onSignUp }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Radiant Real Estate home">
        <Building2 size={30} />
        <span>
          Radiant
          <small>Real Estate</small>
        </span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#top">Home</a>
        <a href="#properties">
          Properties <ChevronDown size={14} />
        </a>
        <a href="#services">Services</a>
        <a href="#network">Investor</a>
        <a href="#clients">Stories</a>
      </nav>

      <Button variant="muted" onClick={onSignUp}>
        Sign Up
      </Button>
    </header>
  );
}

function SearchPanel({ filters, onFilterChange, onSearch }) {
  const fields = [
    { icon: MapPin, label: 'Location', key: 'location', options: locations },
    { icon: Home, label: 'Property Type', key: 'type', options: propertyTypes },
    { icon: KeyRound, label: 'Price Range', key: 'priceRange', options: priceRanges },
  ];

  return (
    <form className="search-panel" aria-label="Find a property" onSubmit={onSearch}>
      {fields.map(({ icon: Icon, label, key, options }) => (
        <label className="search-field" key={label}>
          <span className="field-icon">
            <Icon size={18} />
          </span>
          <span>
            <small>{label}</small>
            <span className="select-wrap">
              <select value={filters[key]} onChange={(event) => onFilterChange(key, event.target.value)}>
                {options.map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </span>
          </span>
        </label>
      ))}
      <Button className="search-button" type="submit">
        <Search size={18} />
        Search
      </Button>
    </form>
  );
}

function Hero({ filters, onFilterChange, onSearch, onSignUp }) {
  return (
    <section className="hero" id="top">
      <Header onSignUp={onSignUp} />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} /> Trusted Canadian property advisors
          </p>
          <h1>Discover Your Dream House</h1>
          <p>
            Buy, sell, or invest with real estate specialists who know the streets,
            the numbers, and the closing table. We match serious buyers with homes
            built for real life and long-term value.
          </p>
          <div className="hero-actions">
            <Button onClick={() => scrollToSection('properties')}>Get Started</Button>
            <Button
              variant="icon"
              aria-label="Explore featured properties"
              onClick={() => scrollToSection('properties')}
            >
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>

        <button
          className="hero-social-proof"
          type="button"
          aria-label="Read client stories"
          onClick={() => scrollToSection('clients')}
        >
          <div className="avatar-stack">
            {testimonials.slice(0, 2).map((person) => (
              <img src={person.avatar} alt="" key={person.name} />
            ))}
            <span>4.9</span>
          </div>
          <p>Find a place where you will love to live, build equity, and relax.</p>
        </button>
      </div>
      <SearchPanel filters={filters} onFilterChange={onFilterChange} onSearch={onSearch} />
    </section>
  );
}

function PropertyCard({ property, onTour }) {
  return (
    <article className="property-card">
      <img src={property.image} alt={`${property.title} in ${property.city}`} />
      <div className="property-info">
        <div>
          <h3>{property.city}</h3>
          <p>{property.title}</p>
        </div>
        <strong>{formatPrice(property.price)}</strong>
      </div>
      <dl className="property-meta">
        <div>
          <BedDouble size={15} />
          <dt>Beds</dt>
          <dd>{property.beds || 'Flex'}</dd>
        </div>
        <div>
          <Bath size={15} />
          <dt>Baths</dt>
          <dd>{property.baths}</dd>
        </div>
        <div>
          <Building2 size={15} />
          <dt>Size</dt>
          <dd>{property.size}</dd>
        </div>
      </dl>
      <Button variant="outline" className="card-action" onClick={() => onTour(property.title)}>
        Book Tour
        <ArrowRight size={16} />
      </Button>
    </article>
  );
}

function Properties({ activeCategory, onCategoryChange, filteredProperties, filters, onReset, onTour }) {
  return (
    <section className="section properties" id="properties">
      <div className="section-heading centered">
        <h2>Best Service for You That You Can Trust</h2>
        <div className="tabs" aria-label="Property categories">
          {categories.map((category) => (
            <button
              type="button"
              className={activeCategory === category ? 'active' : ''}
              aria-pressed={activeCategory === category}
              onClick={() => onCategoryChange(category)}
              key={category}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="result-copy">
          Showing {filteredProperties.length} listing{filteredProperties.length === 1 ? '' : 's'} for{' '}
          {filters.location}, {filters.type}, {filters.priceRange}.
        </p>
      </div>

      {filteredProperties.length > 0 ? (
        <div className="property-grid">
          {filteredProperties.map((property) => (
            <PropertyCard property={property} onTour={onTour} key={property.title} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No listings match those filters yet.</h3>
          <p>Reset the search or choose a broader location to see available properties.</p>
          <Button onClick={onReset}>Reset Search</Button>
        </div>
      )}
    </section>
  );
}

function Services() {
  return (
    <section className="section service-section" id="services">
      <div className="section-heading">
        <h2>We Are Ready to Protect Your Property</h2>
        <Button variant="outline" onClick={() => scrollToSection('footer-contact')}>
          Learn More
          <ArrowRight size={16} />
        </Button>
      </div>
      <div className="service-grid">
        {services.map(({ icon: Icon, title, body }) => (
          <article className="service-item" key={title}>
            <Icon size={24} />
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Network() {
  const [activePin, setActivePin] = useState('North America');
  const regions = ['North America', 'Europe', 'Asia', 'Africa', 'Australia'];

  return (
    <section className="network" id="network">
      <div>
        <h2>International Property Network & Map Details</h2>
        <p>
          Radiant connects buyers, sellers, and investors across Canada with vetted
          partners in major global markets. Our network gives you sharper pricing,
          smoother relocation support, and reliable investment guidance.
        </p>
        <p className="network-note">
          Active market: <strong>{activePin}</strong>
        </p>
        <div className="stats">
          {stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="map-card" aria-label="Global network map">
        {regions.map((label, index) => (
          <button
            className={`pin pin-${index + 1} ${activePin === label ? 'active-pin' : ''}`}
            type="button"
            onClick={() => setActivePin(label)}
            key={label}
          >
            <MapPin size={22} />
            <em>{label}</em>
          </button>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  function showPrevious() {
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  }

  function showNext() {
    setActiveIndex((current) => (current === testimonials.length - 1 ? 0 : current + 1));
  }

  return (
    <section className="section testimonials" id="clients">
      <div className="section-heading">
        <h2>Experiences of Satisfied Customers</h2>
        <p>
          Home decisions are emotional and financial. Our clients count on us for
          calm guidance, strong negotiation, and honest market insight.
        </p>
      </div>
      <article className="testimonial-card featured-testimonial">
        <div className="stars" aria-label="5 star rating">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star size={15} fill="currentColor" key={index} />
          ))}
        </div>
        <p>{active.quote}</p>
        <div className="client">
          <img src={active.avatar} alt={active.name} />
          <span>
            <strong>{active.name}</strong>
            <small>{active.role}</small>
          </span>
        </div>
        <div className="testimonial-controls">
          <Button variant="icon" aria-label="Previous testimonial" onClick={showPrevious}>
            <ArrowLeft size={18} />
          </Button>
          <span>
            {activeIndex + 1} / {testimonials.length}
          </span>
          <Button variant="icon" aria-label="Next testimonial" onClick={showNext}>
            <ArrowRight size={18} />
          </Button>
        </div>
      </article>
    </section>
  );
}

function Footer({ selectedProperty }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.includes('@')) {
      setMessage('Please enter a valid email so our advisor can reach you.');
      return;
    }
    setMessage(
      selectedProperty
        ? `Thanks. Our advisor will contact you about ${selectedProperty}.`
        : 'Thanks. Our advisor will contact you with available property options.'
    );
    setEmail('');
  }

  return (
    <footer className="footer" id="footer-contact">
      <div className="footer-cta">
        <h2>Let's Talk</h2>
        <form className="email-form" aria-label="Contact newsletter" onSubmit={handleSubmit}>
          <label htmlFor="email">Enter your email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" aria-label="Send email">
            <ArrowRight size={18} />
          </button>
          {message && <p className="form-message">{message}</p>}
        </form>
      </div>
      <div className="footer-grid">
        <div>
          <a className="brand footer-brand" href="#top">
            <Building2 size={28} />
            <span>
              Radiant
              <small>Real Estate</small>
            </span>
          </a>
          <p>Let's create a property plan that fits your goals.</p>
          <p>You can believe in us because every client journey is built on clear market advice.</p>
        </div>
        <div>
          <h3>Address</h3>
          <p>1200 Eastern Alberta, Calgary, Canada T7R2</p>
          <p>9200 Eastern Alberta, Calgary, Canada T7R2</p>
        </div>
        <div>
          <h3>Contact</h3>
          <p>+876-324-876-09876</p>
          <p>Radiantrealestate@gmail.com</p>
          <div className="socials">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              f
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              ig
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              x
            </a>
            <a href="mailto:Radiantrealestate@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-links">
        <a href="#footer-contact">Privacy Policy</a>
        <a href="#footer-contact">Data Privacy</a>
        <a href="#properties">Products</a>
        <a href="#footer-contact">FAQ's</a>
      </div>
    </footer>
  );
}

function App() {
  const [filters, setFilters] = useState({
    location: 'All locations',
    type: 'All homes',
    priceRange: 'Any price',
  });
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState('');

  const filteredProperties = useMemo(
    () =>
      properties.filter((property) => {
        const locationMatch = filters.location === 'All locations' || property.location === filters.location;
        const typeMatch = filters.type === 'All homes' || property.type === filters.type;
        const categoryMatch = activeCategory === 'All' || property.category === activeCategory;
        return locationMatch && typeMatch && categoryMatch && matchesPrice(property, filters.priceRange);
      }),
    [activeCategory, filters]
  );

  function handleFilterChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
    if (key === 'type' && value === 'Commercial') {
      setActiveCategory('Commercial');
    }
    if (key === 'type' && value === 'Apartment') {
      setActiveCategory('Apartment');
    }
    if (key === 'type' && (value === 'House' || value === 'Condo')) {
      setActiveCategory('Residential');
    }
    if (key === 'type' && value === 'All homes') {
      setActiveCategory('All');
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    scrollToSection('properties');
  }

  function resetSearch() {
    setFilters({ location: 'All locations', type: 'All homes', priceRange: 'Any price' });
    setActiveCategory('All');
  }

  function bookTour(propertyTitle) {
    setSelectedProperty(propertyTitle);
    scrollToSection('footer-contact');
  }

  return (
    <main>
      <Hero
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onSignUp={() => scrollToSection('footer-contact')}
      />
      <Properties
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        filteredProperties={filteredProperties}
        filters={filters}
        onReset={resetSearch}
        onTour={bookTour}
      />
      <Services />
      <Network />
      <Testimonials />
      <Footer selectedProperty={selectedProperty} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
