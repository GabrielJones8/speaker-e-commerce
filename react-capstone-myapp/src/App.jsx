import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import './App.css'

const products = [
  {
    id: 'aura-one',
    name: 'Aura One',
    category: 'Wireless speaker',
    price: 349,
    color: 'Chalk',
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85',
    description: 'Room-filling sound, beautifully simple. Aura One pairs deep, detailed audio with a sculptural form that feels at home anywhere.',
  },
  {
    id: 'studio-two',
    name: 'Studio Two',
    category: 'Stereo pair',
    price: 599,
    color: 'Sandstone',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=85',
    description: 'A wider soundstage for the moments that matter. Two precision-tuned speakers bring every note into focus.',
  },
  {
    id: 'roam-mini',
    name: 'Roam Mini',
    category: 'Portable speaker',
    price: 189,
    color: 'Moss',
    tag: '',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1000&q=85',
    description: 'Take your favorite sound outside. Roam Mini is lightweight, weather-ready, and made to go wherever the day takes you.',
  },
  {
    id: 'sub-one',
    name: 'Sub One',
    category: 'Wireless subwoofer',
    price: 429,
    color: 'Midnight',
    tag: '',
    image: 'https://img.magnific.com/premium-photo/black-stereo-bookshelf-speakers-with-three-woofers_1244100-15093.jpg?semt=ais_hybrid&w=740&q=80',
    description: 'Feel the music, not the equipment. Sub One adds a rich, natural low end to your listening setup.',
  },
]

const money = (value) => `$${value.toFixed(2)}`

function Icon({ name, size = 20 }) {
  const paths = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function Header({ count }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="site-header">
      <div className="announcement">A little more music, a lot less noise. <Link to="/shop">Meet Aura One <span>↗</span></Link></div>
      <div className="nav-wrap">
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        <Link className="wordmark" to="/" onClick={closeMenu}>sōl<span>audio</span></Link>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
          <NavLink to="/about" onClick={closeMenu}>Our story</NavLink>
        </nav>
        <Link className="cart-link" to="/cart" aria-label={`Shopping bag, ${count} items`}>
          <span>Bag</span><Icon name="bag" size={19} /><span className="cart-count">{count}</span>
        </Link>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link className="wordmark footer-mark" to="/">sōl<span>audio</span></Link>
      <p>Good sound. Good feeling.</p>
      <div className="footer-links"><Link to="/shop">Shop speakers</Link><Link to="/about">Our story</Link><a href="mailto:hello@solaudio.example">Get in touch</a></div>
      <small>© 2026 sōl audio. Made for listening.</small>
    </footer>
  )
}

function ProductCard({ product, index = 0 }) {
  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <Link to={`/speaker/${product.id}`} className={`product-image product-tone-${product.id}`} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span className="quick-view">Discover <Icon name="arrow" size={15} /></span>
      </Link>
      <div className="product-meta">
        <div><Link to={`/speaker/${product.id}`} className="product-name">{product.name}</Link><span>{product.category} · {product.color}</span></div>
        <span className="product-price">{money(product.price)}</span>
      </div>
    </article>
  )
}

function HomePage() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A quieter kind of loud</p>
          <h1>Sound that<br /><em>feels like home.</em></h1>
          <p className="hero-description">Thoughtful speakers for the everyday soundtrack. Made to be heard, designed to be lived with.</p>
          <Link className="button button-dark" to="/shop">Find your sound <Icon name="arrow" size={17} /></Link>
          <div className="hero-note"><span className="note-star">✳</span><span>Beautifully considered.<br />Unmistakably yours.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1600&q=90" alt="Sculptural wireless speaker in a sunlit living room" />
          </div>
          <div className="hero-caption"><span>AURA ONE / CHALK</span><span>01 — 04</span></div>
          <div className="hero-sticker">Listen<br />closely <span>↘</span></div>
        </div>
        <div className="hero-index">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="home-products section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">Considered sound</p><h2>Find your frequency.</h2></div>
          <Link className="text-link" to="/shop">All speakers <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 3).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </section>

      <section className="manifesto-band" id="journal">
        <span className="manifesto-mark">“</span>
        <p>We believe the best technology doesn’t ask for attention.<br /><em>It just makes the moment better.</em></p>
        <Link to="/about" className="text-link">A little about us <Icon name="arrow" size={16} /></Link>
      </section>

      <section className="promise-row section-pad">
        <div><span>01</span><h3>Sound, not spectacle.</h3><p>Acoustics first. Always.</p></div>
        <div><span>02</span><h3>Made to stay.</h3><p>Materials with a longer story.</p></div>
        <div><span>03</span><h3>Here when you need us.</h3><p>Real people, real support.</p></div>
      </section>
    </main>
  )
}

