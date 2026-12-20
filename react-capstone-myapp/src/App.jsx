import { useEffect, useReducer, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { cartReducer } from './cartReducer'
import './App.css'

const products = [
  {
    id: 'aura-one',
    name: 'Aura One',
    category: 'Wireless speaker',
    price: 349,
    color: 'Chalk',
    tag: 'Bestseller',
    image: 'https://images.pexels.com/photos/13465232/pexels-photo-13465232.jpeg?_gl=1*7tryct*_ga*NTA3Njg3NTYzLjE3OTc3NDYwNzU.*_ga_8JE65Q40S6*czE3OTc3NDYwNzUkbzEkZzEkdDE3OTc3NDYwNzgkajU3JGwwJGgw',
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
    image: 'https://img.magnific.com/free-photo/wireless-white-smart-speaker-digital-device_53876-96821.jpg?semt=ais_hybrid&w=740&q=80',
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
            <img src="https://images.pexels.com/photos/13465232/pexels-photo-13465232.jpeg?_gl=1*7tryct*_ga*NTA3Njg3NTYzLjE3OTc3NDYwNzU.*_ga_8JE65Q40S6*czE3OTc3NDYwNzUkbzEkZzEkdDE3OTc3NDYwNzgkajU3JGwwJGgw" alt="Sculptural wireless speaker in a sunlit living room" />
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

function ShopPage() {
  const [category, setCategory] = useState('All speakers')
  const categories = ['All speakers', 'Wireless', 'Portable', 'Stereo']
  const filtered = products.filter((product) => category === 'All speakers' ||
    (category === 'Wireless' && product.category.includes('Wireless')) ||
    (category === 'Portable' && product.category.includes('Portable')) ||
    (category === 'Stereo' && product.category.includes('Stereo')))
  return (
    <main className="shop-page page-pad">
      <div className="shop-intro">
        <p className="eyebrow">The collection / 2025</p>
        <h1>Good things<br /><em>sound better.</em></h1>
        <p>Meet the speakers made to make more of the music you love.</p>
      </div>
      <div className="shop-toolbar">
        <div className="filter-list" aria-label="Filter speakers">
          {categories.map((item) => <button key={item} className={category === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <span>{filtered.length} thoughtfully made {filtered.length === 1 ? 'speaker' : 'speakers'}</span>
      </div>
      <div className="product-grid shop-grid">
        {filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
      </div>
      <div className="shop-note"><span>✳</span> Every speaker comes with free shipping, a 30-day listen-at-home trial, and a 2-year warranty.</div>
    </main>
  )
}



function DetailPage({ addToCart }) {
  const { slug } = useParams()
  const product = products.find((item) => item.id === slug)
  const [added, setAdded] = useState(false)
  const navigate = useNavigate()
  if (!product) return <NotFoundPage />
  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2200)
  }
  return (
    <main className="detail-page page-pad">
      <div className="breadcrumbs"><Link to="/shop">Speakers</Link><span>/</span><span>{product.name}</span></div>
      <div className="detail-layout">
        <div className={`detail-image product-tone-${product.id}`}><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category} / {product.color}</p>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span>★★★★★</span> 4.9 <span className="rating-count">(128 reviews)</span></div>
          <p className="detail-description">{product.description}</p>
          <p className="detail-price">{money(product.price)} <span>Free shipping included</span></p>
          <div className="color-choice"><span>Color</span><button aria-label={`Selected color: ${product.color}`}><span className="color-dot" />{product.color}<Icon name="check" size={14} /></button></div>
          <button className={added ? 'button button-dark add-button is-added' : 'button button-dark add-button'} onClick={handleAdd}>{added ? <><Icon name="check" size={17} /> Added to your bag</> : <>Add to bag — {money(product.price)} <Icon name="arrow" size={17} /></>}</button>
          <p className="delivery-note"><span>↗</span> Ships free in 1–2 business days</p>
          <div className="detail-accordions">
            <details><summary>What it sounds like <span>+</span></summary><p>Warm, balanced and beautifully detailed. Tuned to bring vocals forward and let every instrument breathe.</p></details>
            <details><summary>What's in the box <span>+</span></summary><p>Your speaker, a power cable, a quick-start guide, and a little note from us.</p></details>
            <details><summary>Shipping & returns <span>+</span></summary><p>Enjoy free shipping and a 30-day listen-at-home trial. If it’s not the one, send it back on us.</p></details>
          </div>
          <button className="back-link" onClick={() => navigate('/shop')}>← Back to all speakers</button>
        </div>
      </div>
      <section className="detail-footnote"><p>Designed for your everyday.</p><span>Less setup. More listening.</span><span>01 — 04</span></section>
    </main>
  )
}


function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero page-pad">
        <p className="eyebrow">A note from sōl</p>
        <h1>We make room<br />for <em>the feeling.</em></h1>
        <p>Because music has never been background noise. It’s the whole point.</p>
      </section>
      <div className="about-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85" alt="Warm, minimal living room with thoughtful design" /></div>
      <section className="about-story page-pad">
        <p className="eyebrow">Why we’re here</p>
        <div><h2>Less, but<br /><em>with feeling.</em></h2><p>We started sōl with a simple thought: what if the things that bring us closer sounded as good as they looked? So we brought together acoustic engineers, curious listeners, and people who care about the details. Then we made speakers that feel less like tech, and more like yours.</p><p>No unnecessary noise. No features for features’ sake. Just honest materials, thoughtful design, and sound that gives every day a little more life.</p><Link to="/shop" className="text-link">Meet the collection <Icon name="arrow" size={16} /></Link></div>
      </section>
      <section className="about-values">
        <div><span>01 / LISTEN WELL</span><h3>Sound is a feeling.</h3><p>We tune with intention, so what you hear feels just right.</p></div>
        <div><span>02 / MAKE IT MATTER</span><h3>Good design lives in.</h3><p>Considered forms and honest materials, made for everyday life.</p></div>
        <div><span>03 / KEEP IT HUMAN</span><h3>People, always.</h3><p>From our first hello to your thousandth song, we're here.</p></div>
      </section>
    </main>
  )
}


function CartPage({ cart, updateQuantity, removeItem }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [checkoutMessage, setCheckoutMessage] = useState(false)
  const handleCheckout = (event) => {
    event.preventDefault()

    if (!email.trim()) {
      setEmailError('Enter your email address to continue.')
      setCheckoutMessage(false)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Enter a valid email address.')
      setCheckoutMessage(false)
      return
    }

    setEmailError('')
    setCheckoutMessage(true)
  }

  if (!cart.length) return (
    <main className="cart-page page-pad empty-cart">
      <p className="eyebrow">Your bag / 00</p><h1>A little quiet<br /><em>in here.</em></h1>
      <p>Good sound is just around the corner.</p><Link className="button button-dark" to="/shop">Explore speakers <Icon name="arrow" size={17} /></Link>
    </main>
  )
  return (
    <main className="cart-page page-pad">
      <div className="cart-title"><div><p className="eyebrow">Your bag / {String(cart.reduce((sum, item) => sum + item.quantity, 0)).padStart(2, '0')}</p><h1>Sounds good.</h1></div><Link className="text-link" to="/shop">Keep looking <Icon name="arrow" size={16} /></Link></div>
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-header"><span>Item</span><span>Quantity</span><span>Total</span></div>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <Link to={`/speaker/${item.id}`} className={`cart-thumb product-tone-${item.id}`}><img src={item.image} alt="" /></Link>
              <div className="cart-product-info"><Link to={`/speaker/${item.id}`}>{item.name}</Link><span>{item.color} / {item.category}</span><button onClick={() => removeItem(item.id)}>Remove</button></div>
              <div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><Icon name="minus" size={14} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}><Icon name="plus" size={14} /></button></div>
              <span className="cart-line-total">{money(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="cart-reassurance"><span>✳</span> Free shipping on every order. Always.</div>
        </div>
        <aside className="order-summary">
          <p className="eyebrow">The little details</p><h2>Your total</h2>
          <div><span>Subtotal</span><span>{money(total)}</span></div>
          <div><span>Shipping</span><span className="free-label">On us</span></div>
          <div className="summary-total"><span>Total</span><span>{money(total)}</span></div>
          <p className="tax-note">Taxes included where applicable.</p>
          <form className="checkout-form" onSubmit={handleCheckout} noValidate>
            <label htmlFor="checkout-email">Email address</label>
            <input
              id="checkout-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setEmailError('')
                setCheckoutMessage(false)
              }}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'checkout-email-error' : undefined}
            />
            {emailError && <p className="checkout-error" id="checkout-email-error" role="alert">{emailError}</p>}
            <button className="button button-dark checkout-button" type="submit">Continue to checkout <Icon name="arrow" size={17} /></button>
          </form>
          {checkoutMessage && <p className="checkout-message" role="status">Thanks for listening — checkout is coming soon.</p>}
          <p className="trial-note">30-day listen-at-home trial <span>·</span> 2-year warranty</p>
        </aside>
      </div>
      <section className="cart-recommend"><div><p className="eyebrow">Something to go with?</p><h2>Complete your setup.</h2></div><div className="recommend-products">{products.filter((product) => !cart.some((item) => item.id === product.id)).slice(0, 2).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div></section>
    </main>
  )
}


function NotFoundPage() {
  return <main className="not-found page-pad"><p className="eyebrow">Lost in the music?</p><h1>We couldn't<br /><em>find that one.</em></h1><Link className="button button-dark" to="/shop">Back to speakers <Icon name="arrow" size={17} /></Link></main>
}


function Store() {
  const [cart, dispatch] = useReducer(cartReducer, undefined, () => {
    try {
      return JSON.parse(localStorage.getItem('sol-audio-cart') || '[]')
    } catch {
      return []
    }
  })


  useEffect(() => {
    localStorage.setItem('sol-audio-cart', JSON.stringify(cart))
  }, [cart])


  const addToCart = (product) => dispatch({ type: 'add', product })
  const updateQuantity = (id, quantity) => dispatch({ type: 'updateQuantity', id, quantity })
  const removeItem = (id) => dispatch({ type: 'remove', id })
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)


  return (
    <>
      <Header count={count} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/speaker/:slug" element={<DetailPage addToCart={addToCart} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/cart" element={<CartPage cart={cart} updateQuantity={updateQuantity} removeItem={removeItem} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  )
}


function App() {
  return <BrowserRouter><Store /></BrowserRouter>
}

export default App
