import Head from 'next/head'
import { useState } from 'react'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Sample Indian apps data - Ready for your app links
  const sampleApps = [
    {
      id: 1,
      name: 'Placeholder App 1',
      category: 'Utilities',
      description: 'Add your Indian app link here',
      rating: 4.5,
      reviews: 1250,
      icon: '📱',
      link: '#',
    },
    {
      id: 2,
      name: 'Placeholder App 2',
      category: 'Social',
      description: 'Replace with actual Indian app',
      rating: 4.3,
      reviews: 980,
      icon: '💬',
      link: '#',
    },
    {
      id: 3,
      name: 'Placeholder App 3',
      category: 'Business',
      description: 'Add your curated Indian apps',
      rating: 4.7,
      reviews: 2100,
      icon: '📊',
      link: '#',
    },
    {
      id: 4,
      name: 'Placeholder App 4',
      category: 'Entertainment',
      description: 'Indian developers & services',
      rating: 4.4,
      reviews: 1500,
      icon: '🎬',
      link: '#',
    },
    {
      id: 5,
      name: 'Placeholder App 5',
      category: 'Utilities',
      description: 'Made in India, for India',
      rating: 4.6,
      reviews: 1800,
      icon: '🛠️',
      link: '#',
    },
    {
      id: 6,
      name: 'Placeholder App 6',
      category: 'Business',
      description: 'Support Indian innovation',
      rating: 4.8,
      reviews: 2450,
      icon: '💼',
      link: '#',
    },
  ]

  const categories = ['All', 'Utilities', 'Social', 'Business', 'Entertainment']

  const filteredApps = sampleApps.filter(app => {
    const matchesCategory = selectedCategory === 'all' || app.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          app.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating)) + (rating % 1 ? '✨' : '')
  }

  return (
    <div>
      <Head>
        <title>Indian Play Store - Discover Indian Apps</title>
        <meta name="description" content="Discover and download the best Indian apps" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Header */}
      <header>
        <div className="header-container">
          <div className="logo">
            <span className="logo-icon">🇮🇳</span>
            <span>Indian Play Store</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#apps">Apps</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Indian Apps</h1>
          <p>Your gateway to the finest applications made in India</p>
          <button className="cta-button">Explore Apps</button>
        </div>
      </section>

      {/* Main Content */}
      <main className="container">
        {/* Search Section */}
        <section className="section">
          <h2>Find Your Favorite App</h2>
          <p className="section-description">Search through our curated collection of Indian applications</p>
          
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-button">Search</button>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-tab ${selectedCategory === category.toLowerCase() ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.toLowerCase())}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Apps Grid */}
        <section className="section">
          <h2>Popular Apps</h2>
          <p className="section-description">Trending Indian applications loved by millions</p>
          
          {filteredApps.length > 0 ? (
            <div className="apps-grid">
              {filteredApps.map((app) => (
                <div key={app.id} className="app-card fade-in">
                  <div className="app-icon">{app.icon}</div>
                  <div className="app-info">
                    <h3 className="app-name">{app.name}</h3>
                    <span className="app-category">{app.category}</span>
                    <p className="app-description">{app.description}</p>
                    <div className="app-rating">
                      <span className="stars">{renderStars(app.rating)}</span>
                      <span className="rating-text">{app.rating} ({app.reviews} reviews)</span>
                    </div>
                    <button className="app-button" onClick={() => window.open(app.link, '_blank')}>
                      View App
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No apps found matching your search. Try adjusting your filters.</p>
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="section">
          <h2>Why Choose Indian Play Store?</h2>
          <p className="section-description">Supporting Indian developers and innovation</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Made in India</h3>
              <p>Curated apps built by talented Indian developers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Safe</h3>
              <p>All apps are verified and tested for safety</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Competitive pricing supporting local developers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Support Local</h3>
              <p>Direct support for Indian entrepreneurs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast & Reliable</h3>
              <p>Quick downloads optimized for Indian networks</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h3>Quality Apps</h3>
              <p>High-quality applications with great reviews</p>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="section">
          <h2>Getting Started</h2>
          <p className="section-description">How to use Indian Play Store</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">1️⃣</div>
              <h3>Browse Apps</h3>
              <p>Explore our collection of Indian applications across different categories</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">2️⃣</div>
              <h3>Check Details</h3>
              <p>Read reviews, ratings, and detailed information about each app</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">3️⃣</div>
              <h3>Download</h3>
              <p>Click to download or install the app directly on your device</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <ul>
              <li><a href="#about">About Indian Play Store</a></li>
              <li><a href="#mission">Our Mission</a></li>
              <li><a href="#values">Our Values</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Developers</h4>
            <ul>
              <li><a href="#submit">Submit Your App</a></li>
              <li><a href="#guidelines">Guidelines</a></li>
              <li><a href="#support">Developer Support</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Indian Play Store. All rights reserved.</p>
          <p>Made with 🇮🇳 for Indian developers and users</p>
        </div>
      </footer>
    </div>
  )
}
