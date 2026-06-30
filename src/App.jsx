/**
 * App.jsx – root React component matching user's design UI template.
 * Includes interactive navigation, predictive highlights, fast suggestion pills,
 * side explanation columns, and a clean professional footer.
 */

import React, { useState } from 'react';
import PreferenceForm from './components/PreferenceForm.jsx';
import ProductCard from './components/ProductCard.jsx';
import productsData from './data/products.js';
import { fetchRecommendations } from './api/recommendation.js';
import { Sparkles, BrainCircuit, Activity, Heart, ShieldAlert, BadgeCheck } from 'lucide-react';
import './index.css';

function App() {
  const [products] = useState(productsData);
  const [filtered, setFiltered] = useState(productsData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('Discover');

  const handleRecommend = async (prompt) => {
    setLoading(true);
    setError(null);
    try {
      const recommendedNames = await fetchRecommendations(prompt);
      
      if (recommendedNames.length === 0) {
        setFiltered([]);
        return;
      }
      
      // Filter list based on matching recommended product names (exact or partial keyword matches)
      const matched = products.filter(p => 
        recommendedNames.some(name => {
          const normName = name.toLowerCase().trim();
          const normProd = p.name.toLowerCase().trim();
          return normName.includes(normProd) || normProd.includes(normName);
        })
      );
      
      setFiltered(matched);
    } catch (e) {
      console.error(e);
      setError('Failed to fetch recommendations. Make sure your API key is correct.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFiltered(products);
    setError(null);
  };

  // Helper shortcuts for the popular search tags
  const handleTagClick = (tag) => {
    handleRecommend(tag);
  };

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <header className="main-header">
        <div className="logo-section">
          <BrainCircuit className="logo-icon" />
          <span className="logo-text">AI Engine</span>
        </div>
        <nav className="nav-bar">
          {['Discover', 'Trending', 'Saved'].map((tab) => (
            <button
              key={tab}
              className={`nav-link ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="user-actions">
          <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
      </header>

      {/* Hero Badge */}
      <div className="hero-section">
        <div className="predictive-badge">
          <Sparkles size={14} className="badge-spark" />
          <span>Powered by Predictive Intelligence</span>
        </div>
        
        <h2 className="hero-title">
          Find exactly what you're looking for with <span className="highlight">AI Clarity</span>
        </h2>
        
        {/* Search Engine Form */}
        <PreferenceForm onSubmit={handleRecommend} onReset={reset} loading={loading} />
        
        {/* Popular Tags */}
        <div className="popular-tags">
          <span className="tag-label">Popular:</span>
          <button onClick={() => handleTagClick("Phones under $500")} className="tag-pill">Phones under $500</button>
          <button onClick={() => handleTagClick("Noise cancelling headphones")} className="tag-pill">Noise cancelling headphones</button>
          <button onClick={() => handleTagClick("Photography gear")} className="tag-pill">Photography gear</button>
        </div>
      </div>

      {/* Main Catalog View */}
      <main className="content-area">
        <div className="section-header">
          <div className="title-block">
            <h3>Trending AI Recommendations</h3>
            <p>Curated based on current global trends and high satisfaction scores.</p>
          </div>
          <button onClick={reset} className="view-all">View all recommendations &rarr;</button>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="product-grid">
          {filtered.length > 0 ? (
            filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))
          ) : (
            <div className="empty-state">
              <ShieldAlert size={48} className="empty-icon" />
              <h4>No products matched your request</h4>
              <p>Try refining your preferences or reset the catalog view.</p>
              <button onClick={reset} className="pref-btn">Reset Catalog</button>
            </div>
          )}
        </div>
      </main>

      {/* Bottom NLP Details Grid */}
      <section className="nlp-details">
        <div className="nlp-card">
          <div className="card-header">
            <div className="nlp-icon-box">
              <Activity size={20} />
            </div>
            <h4>Natural Language Processing</h4>
          </div>
          <p>
            Our AI doesn't just look for keywords. It understands context, budget constraints, and intent. Ask for "something for my travels" and it'll suggest lightweight gear, noise-canceling tech, and portable chargers.
          </p>
          
          <ul className="nlp-features">
            <li>
              <BadgeCheck className="feature-check" size={16} />
              <span>Sentiment & Need Analysis</span>
            </li>
            <li>
              <BadgeCheck className="feature-check" size={16} />
              <span>Real-time Pricing Comparisons</span>
            </li>
            <li>
              <BadgeCheck className="feature-check" size={16} />
              <span>Verified Review Summarization</span>
            </li>
          </ul>
        </div>

        <div className="explanation-section">
          <h3>The Intelligence Behind the Choice</h3>
          <p>
            Stop scrolling through endless lists. Start having a conversation with your shopping assistant. We process over 1M data points daily to ensure your 'Match Score' is truly representative of your needs.
          </p>
        </div>
      </section>

      {/* System Footer */}
      <footer className="main-footer">
        <div className="footer-left">
          <strong>AI Engine</strong>
          <span>&copy; {new Date().getFullYear()} AI Engine Demo. Powered by Predictive Intelligence.</span>
        </div>
        <div className="footer-links">
          <a href="#doc">Documentation</a>
          <a href="#api">API Reference</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
