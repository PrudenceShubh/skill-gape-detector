import React, { useState, useEffect } from 'react';
import './App.css';

// SVG Icons
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#ffb703' }}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
);

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '6px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [toastMessage, setToastMessage] = useState('');
  const [o2Index, setO2Index] = useState(0);

  // Show premium feedback message
  const triggerToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const addToCart = (productName) => {
    setCartCount(prev => prev + 1);
    triggerToast(`Added ${productName} to your cart!`);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    triggerToast('Thank you for subscribing to FloraVision updates!');
    e.target.reset();
  };

  // O2 Plant Slides data
  const o2Plants = [
    {
      name: "Aglaonema plant",
      desc: "Oxygen-producing plants, often referred to as 'O2 plants,' are those that release oxygen into the atmosphere through the process of photosynthesis. Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
      img: "/images/p.png",
      id: "01/04"
    },
    {
      name: "Sansevieria plant",
      desc: "Also known as the Snake Plant, this O2 powerhouse is highly efficient at converting carbon dioxide into oxygen, even at night. Excellent for bedrooms, it filters benzene, formaldehyde, xylene, and toluene, making it the perfect low-maintenance air purifier.",
      img: "/images/p5.png",
      id: "02/04"
    },
    {
      name: "Agave plant",
      desc: "Thriving in dry and sunny spaces, the Agave plant not only offers a dramatic geometric aesthetic but also helps clean indoor environments. Its resilient foliage oxygenates local spaces efficiently with minimal water requirements.",
      img: "/images/p6.png",
      id: "03/04"
    },
    {
      name: "Swiss cheese Plant",
      desc: "Known scientifically as Monstera Deliciosa, its broad perforated leaves capture light efficiently, producing rich oxygen. It acts as an excellent natural humidifier and dust filter, bringing lush jungle-like vitality to any room.",
      img: "/images/p4.png",
      id: "04/04"
    }
  ];

  const nextO2 = () => {
    setO2Index((prev) => (prev + 1) % o2Plants.length);
  };

  const prevO2 = () => {
    setO2Index((prev) => (prev - 1 + o2Plants.length) % o2Plants.length);
  };

  // Set active nav link on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'trendy', 'products', 'reviews', 'o2'];
      const scrollPos = window.scrollY + 200;

      for (let section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notification">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <div className="logo" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer' }}>
            <span style={{ color: 'var(--primary-accent)', fontSize: '1.8rem' }}>🌿</span>
            <span>FloraVision.</span>
          </div>

          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`}>
            <li>
              <a
                href="#home"
                className={activeSection === 'home' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#trendy"
                className={activeSection === 'trendy' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('trendy'); }}
              >
                Plants Type
              </a>
            </li>
            <li>
              <a
                href="#products"
                className={activeSection === 'products' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('products'); }}
              >
                Best Sellers
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                className={activeSection === 'reviews' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('reviews'); }}
              >
                Reviews
              </a>
            </li>
            <li>
              <a
                href="#o2"
                className={activeSection === 'o2' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('o2'); }}
              >
                O2 Collection
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="nav-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
              <SearchIcon />
            </button>
            <button className="nav-btn" onClick={() => triggerToast(`Your cart contains ${cartCount} items.`)} aria-label="Cart" style={{ position: 'relative' }}>
              <CartIcon />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="nav-btn menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Floating Search Bar */}
        {searchOpen && (
          <div className="search-bar-dropdown">
            <div className="container search-inner">
              <input
                type="text"
                placeholder="Search premium plants (e.g. Cactus, Lilies)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button className="btn-primary" onClick={() => {
                triggerToast(`Searching for "${searchQuery}"...`);
                setSearchOpen(false);
              }}>Search</button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="hero container">
        <div className="hero-content">
          <h1 className="hero-title">Earth’s Exhale</h1>
          <p className="hero-desc">
            &quot;Earth Exhale&quot; symbolizes the purity and vitality of the Earth&apos;s natural environment and its essential role in sustaining life.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('products')}>Buy Now</button>
            <button className="btn-secondary" onClick={() => triggerToast("Launching the product live video walkthrough...")}>
              <span className="play-icon">▶</span> Live Demo
            </button>
          </div>

          <div className="hero-testimonial">
            <div className="testimonial-user">
              <img src="/images/u3.png" alt="Ronnie Hamill" className="user-avatar" />
              <div className="user-info">
                <h4>Ronnie Hamill</h4>
                <div className="stars">
                  <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              &quot;I can&apos;t express how thrilled I am with my new plants! They bring such a fresh and vibrant energy to my space.&quot;
            </p>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-card">
            <span className="hero-card-tag">Indoor Plant</span>
            <img src="/images/p.png" alt="Aglaonema plant" className="hero-plant-img floating" />
            <div className="hero-card-info">
              <div>
                <h3>Aglaonema plant</h3>
                <p>Rs. 350/-</p>
              </div>
              <button className="hero-card-btn" onClick={() => addToCart("Aglaonema plant (Hero)")}>Buy Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trendy Plants Section */}
      <section id="trendy" className="trendy-section container">
        <h2 className="section-title">Our Trendy plants</h2>

        {/* Row 1 */}
        <div className="trendy-row">
          <div className="trendy-image-container">
            <img src="/images/u1.png" alt="Desk Decoration Plant 1" className="trendy-img" />
          </div>
          <div className="trendy-info">
            <span className="trendy-label">Decor Inspiration</span>
            <h3 className="trendy-title">For Your Desks Decorations</h3>
            <p className="trendy-desc">
              I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference! The vibrant green leaves brighten up my office.
            </p>
            <span className="trendy-price">Rs. 599/-</span>
            <div className="trendy-actions">
              <button className="btn-outline" onClick={() => triggerToast("Redirecting to product details...")}>Explore</button>
              <button className="btn-icon-only" onClick={() => addToCart("Premium Desk Plant (599)")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="trendy-row reverse">
          <div className="trendy-image-container">
            <img src="/images/u2.png" alt="Desk Decoration Plant 2" className="trendy-img" />
          </div>
          <div className="trendy-info">
            <span className="trendy-label">Natural Serenity</span>
            <h3 className="trendy-title">For Your Desks Decorations</h3>
            <p className="trendy-desc">
              The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming. Perfect for high-productivity environments.
            </p>
            <span className="trendy-price">Rs. 399/-</span>
            <div className="trendy-actions">
              <button className="btn-outline" onClick={() => triggerToast("Redirecting to product details...")}>Explore</button>
              <button className="btn-icon-only" onClick={() => addToCart("Serenity Desk Plant (399)")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Top Selling Plants Section */}
      <section id="products" className="top-selling-section container">
        <h2 className="section-title">Our Top Selling Plants</h2>
        <div className="grid-3">
          {/* Card 1 */}
          <div className="glass-card product-card">
            <div className="product-card-img-wrapper">
              <img src="/images/p.png" alt="Aglaonema plant" className="product-card-img" />
            </div>
            <div className="product-card-content">
              <h3 className="product-name">Aglaonema plant</h3>
              <p className="product-desc">The Aglaonema plant, commonly known as Chinese Evergreen, is famous for its beautiful foliage and ease of care.</p>
            </div>
            <div className="product-footer">
              <span className="product-price">Rs. 300/-</span>
              <button className="btn-icon-only" onClick={() => addToCart("Aglaonema plant")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card product-card">
            <div className="product-card-img-wrapper">
              <img src="/images/p2.png" alt="Plantain Lilies" className="product-card-img" />
            </div>
            <div className="product-card-content">
              <h3 className="product-name">Plantain Lilies</h3>
              <p className="product-desc">Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes, and colors.</p>
            </div>
            <div className="product-footer">
              <span className="product-price">Rs. 380/-</span>
              <button className="btn-icon-only" onClick={() => addToCart("Plantain Lilies")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card product-card">
            <div className="product-card-img-wrapper">
              <img src="/images/p3.png" alt="Cactus" className="product-card-img" />
            </div>
            <div className="product-card-content">
              <h3 className="product-name">Cactus</h3>
              <p className="product-desc">Known for their ability to thrive in arid desert environments, cacti make beautiful, highly resilient statement plants.</p>
            </div>
            <div className="product-footer">
              <span className="product-price">Rs. 259/-</span>
              <button className="btn-icon-only" onClick={() => addToCart("Cactus")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>

          {/* Card 4 */}
          <div className="glass-card product-card">
            <div className="product-card-img-wrapper">
              <img src="/images/p4.png" alt="Swiss cheese Plant" className="product-card-img" />
            </div>
            <div className="product-card-content">
              <h3 className="product-name">Swiss cheese Plant</h3>
              <p className="product-desc">A highly popular tropical houseplant famous for its iconic, split-perforated dark-green leaves.</p>
            </div>
            <div className="product-footer">
              <span className="product-price">Rs. 400/-</span>
              <button className="btn-icon-only" onClick={() => addToCart("Swiss cheese Plant")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>

          {/* Card 5 */}
          <div className="glass-card product-card">
            <div className="product-card-img-wrapper">
              <img src="/images/p5.png" alt="Sansevieria plant" className="product-card-img" />
            </div>
            <div className="product-card-content">
              <h3 className="product-name">Sansevieria plant</h3>
              <p className="product-desc">An extremely popular indoor plant praised for its striking vertical architecture and low maintenance.</p>
            </div>
            <div className="product-footer">
              <span className="product-price">Rs. 450/-</span>
              <button className="btn-icon-only" onClick={() => addToCart("Sansevieria plant")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>

          {/* Card 6 */}
          <div className="glass-card product-card">
            <div className="product-card-img-wrapper">
              <img src="/images/p6.png" alt="Agave plant" className="product-card-img" />
            </div>
            <div className="product-card-content">
              <h3 className="product-name">Agave plant</h3>
              <p className="product-desc">A diverse genus of spiky succulent plants known for their rosette forms, thick fleshy leaves, and drought tolerance.</p>
            </div>
            <div className="product-footer">
              <span className="product-price">Rs. 359/-</span>
              <button className="btn-icon-only" onClick={() => addToCart("Agave plant")} aria-label="Add to cart">
                <CartIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="reviews-section container">
        <h2 className="section-title">Customer Review</h2>
        <div className="reviews-grid">
          {/* Review 1 */}
          <div className="glass-card review-card">
            <div className="review-header">
              <img src="/images/u1.png" alt="Shelly Russel" className="review-avatar" />
              <div>
                <h4 className="review-user-name">Shelly Russel</h4>
                <div className="review-stars">
                  <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
                </div>
              </div>
            </div>
            <p className="review-comment">
              &quot;Just got my hands on some absolutely awesome plants, and I couldn&apos;t be happier! Highly recommend FloraVision.&quot;
            </p>
          </div>

          {/* Review 2 */}
          <div className="glass-card review-card">
            <div className="review-header">
              <img src="/images/u2.png" alt="Lula Rolfson" className="review-avatar" />
              <div>
                <h4 className="review-user-name">Lula Rolfson</h4>
                <div className="review-stars">
                  <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
                </div>
              </div>
            </div>
            <p className="review-comment">
              &quot;Each one has its own unique charm and personality, and they&apos;ve already started brightening up my workspace. The vibrant colors make a huge difference.&quot;
            </p>
          </div>

          {/* Review 3 */}
          <div className="glass-card review-card">
            <div className="review-header">
              <img src="/images/u3.png" alt="Carol Huels" className="review-avatar" />
              <div>
                <h4 className="review-user-name">Carol Huels</h4>
                <div className="review-stars">
                  <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
                </div>
              </div>
            </div>
            <p className="review-comment">
              &quot;It&apos;s like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!&quot;
            </p>
          </div>
        </div>
      </section>

      {/* O2 Collection Section */}
      <section id="o2" className="o2-section container">
        <h2 className="section-title">Our Best o2</h2>
        <div className="o2-card">
          <div className="o2-img-container">
            <img src={o2Plants[o2Index].img} alt={o2Plants[o2Index].name} className="o2-img floating" />
          </div>
          <div className="o2-info">
            <h3 className="o2-title">We Have Small And Best O2 Plants Collection&apos;s</h3>
            <p className="o2-desc">{o2Plants[o2Index].desc}</p>

            <div className="o2-controls">
              <button className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => addToCart(`O2 Collection - ${o2Plants[o2Index].name}`)}>
                Explore <ArrowRight />
              </button>

              <div className="o2-arrows">
                <button className="o2-arrow-btn" onClick={prevO2} aria-label="Previous plant">
                  <ChevronLeft />
                </button>
                <button className="o2-arrow-btn" onClick={nextO2} aria-label="Next plant">
                  <ChevronRight />
                </button>
              </div>

              <div className="o2-pagination">
                <span>{o2Plants[o2Index].id}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span style={{ color: 'var(--primary-accent)', fontSize: '1.8rem' }}>🌿</span>
              <span>FloraVision.</span>
            </div>
            <p className="footer-brand-desc">
              &quot;From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment.&quot;
            </p>
            <div className="social-links">
              <a href="#fb" className="social-icon" onClick={(e) => { e.preventDefault(); triggerToast("Redirecting to Facebook..."); }}>FB</a>
              <a href="#tw" className="social-icon" onClick={(e) => { e.preventDefault(); triggerToast("Redirecting to Twitter..."); }}>TW</a>
              <a href="#li" className="social-icon" onClick={(e) => { e.preventDefault(); triggerToast("Redirecting to LinkedIn..."); }}>LI</a>
            </div>
          </div>

          <div className="footer-nav">
            <h4 className="footer-title">Quick Link&apos;s</h4>
            <ul className="footer-links">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a></li>
              <li><a href="#trendy" onClick={(e) => { e.preventDefault(); scrollToSection('trendy'); }}>Type&apos;s Of plant&apos;s</a></li>
              <li><a href="#products" onClick={(e) => { e.preventDefault(); scrollToSection('products'); }}>Contact</a></li>
              <li><a href="#privacy" onClick={(e) => { e.preventDefault(); triggerToast("Opening Privacy Policy..."); }}>Privacy</a></li>
            </ul>
          </div>

          <div className="footer-subscribe">
            <h4 className="footer-title">For Every Update.</h4>
            <form onSubmit={handleSubscribe} className="subscribe-form">
              <input type="email" placeholder="Enter Email" required className="subscribe-input" />
              <button type="submit" className="subscribe-btn">SUBSCRIBE</button>
            </form>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>FloraVision © all right reserve</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
