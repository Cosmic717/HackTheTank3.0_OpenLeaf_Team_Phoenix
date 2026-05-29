import { useState, useEffect } from 'react'
import './LandingPage.css'

export default function LandingPage({ onNavigate }) {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        setVisible(true)
    }, [])

    return (
        <div className="landing">
            {/* Floating leaf particles */}
            <div className="leaf-particles">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className={`leaf-particle leaf-${i + 1}`}>🍃</div>
                ))}
            </div>

            {/* Navbar */}
            <nav className="landing-nav">
                <div className="container nav-inner">
                    <div className="nav-logo" onClick={() => onNavigate('#/')}>
                        <span className="logo-icon">🍃</span>
                        <span className="logo-text">Open<span className="text-gradient">Leaf</span></span>
                    </div>
                    <div className="nav-links">
                        <a href="#features">Features</a>
                        <a href="#how-it-works">How It Works</a>
                        <button className="btn btn-primary btn-sm" onClick={() => onNavigate('#/dashboard')}>
                            Brand Dashboard
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className={`hero ${visible ? 'hero-visible' : ''}`}>
                <div className="container hero-inner">
                    <div className="hero-badge animate-fade-in-up">
                        <span className="badge badge-green">🚀 Built for the Future of D2C</span>
                    </div>
                    <h1 className="hero-title animate-fade-in-up delay-1">
                        Returns that <span className="text-gradient">Save Revenue</span>,<br />
                        Not Lose It
                    </h1>
                    <p className="hero-subtitle animate-fade-in-up delay-2">
                        AI-powered returns & exchanges platform that turns your biggest cost center
                        into a revenue retention engine. Instant verification, smart nudges, zero fraud.
                    </p>
                    <div className="hero-actions animate-fade-in-up delay-3">
                        <button className="btn btn-primary btn-lg" onClick={() => onNavigate('#/return')}>
                            🛒 Try Customer Flow
                        </button>
                        <button className="btn btn-secondary btn-lg" onClick={() => onNavigate('#/dashboard')}>
                            📊 Brand Dashboard
                        </button>
                    </div>
                    <div className="hero-stats animate-fade-in-up delay-4">
                        <div className="hero-stat">
                            <span className="hero-stat-value text-gradient">82%</span>
                            <span className="hero-stat-label">Auto-Approved</span>
                        </div>
                        <div className="hero-stat-divider"></div>
                        <div className="hero-stat">
                            <span className="hero-stat-value text-gradient-gold">61%</span>
                            <span className="hero-stat-label">Choose Exchange</span>
                        </div>
                        <div className="hero-stat-divider"></div>
                        <div className="hero-stat">
                            <span className="hero-stat-value text-gradient">2.4 hrs</span>
                            <span className="hero-stat-label">Avg Resolution</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Before / After */}
            <section className="section" id="how-it-works">
                <div className="container">
                    <h2 className="section-title animate-fade-in-up">
                        The <span className="text-gradient-gold">Old Way</span> vs <span className="text-gradient">OpenLeaf</span>
                    </h2>
                    <div className="comparison-grid">
                        <div className="comparison-card comparison-old glass-card animate-fade-in-up delay-1">
                            <div className="comparison-header">
                                <span className="comparison-icon">😤</span>
                                <h3>Traditional Returns</h3>
                            </div>
                            <ul className="comparison-list">
                                <li><span className="comparison-x">✕</span> Fill long forms manually</li>
                                <li><span className="comparison-x">✕</span> Wait 3-5 days for approval</li>
                                <li><span className="comparison-x">✕</span> Default to refund (revenue lost)</li>
                                <li><span className="comparison-x">✕</span> Manual fraud checks</li>
                                <li><span className="comparison-x">✕</span> No damage origin analysis</li>
                                <li><span className="comparison-x">✕</span> Brands lose ₹2.5L+ monthly</li>
                            </ul>
                        </div>
                        <div className="comparison-vs animate-scale-in delay-2">VS</div>
                        <div className="comparison-card comparison-new glass-card animate-fade-in-up delay-3">
                            <div className="comparison-header">
                                <span className="comparison-icon">🍃</span>
                                <h3>OpenLeaf</h3>
                            </div>
                            <ul className="comparison-list">
                                <li><span className="comparison-check">✓</span> 3-tap return initiation</li>
                                <li><span className="comparison-check">✓</span> Instant AI verification</li>
                                <li><span className="comparison-check">✓</span> Smart exchange nudges (+10% bonus)</li>
                                <li><span className="comparison-check">✓</span> Real-time fraud scoring</li>
                                <li><span className="comparison-check">✓</span> 6-signal damage origin detection</li>
                                <li><span className="comparison-check">✓</span> 61% revenue retained via exchanges</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section" id="features">
                <div className="container">
                    <h2 className="section-title animate-fade-in-up">
                        Four <span className="text-gradient">Innovations</span> That Change Everything
                    </h2>
                    <p className="section-subtitle animate-fade-in-up delay-1">What if returns were built from scratch using modern AI?</p>
                    <div className="features-grid">
                        {[
                            {
                                icon: '📸',
                                title: 'Visual AI Verification',
                                desc: 'Category-adaptive photo capture with guided angles. AI verifies condition instantly — no manual review for 80%+ cases.',
                                color: 'var(--color-accent)',
                            },
                            {
                                icon: '🔄',
                                title: 'Smart Exchange Nudging',
                                desc: 'Instead of refund, suggest personalized exchanges with bonus store credit. 61% of customers prefer exchange over refund.',
                                color: 'var(--color-gold-400)',
                            },
                            {
                                icon: '🛡️',
                                title: 'Fraud Intelligence',
                                desc: 'Real-time behavioral + visual signals score every request. Block abuse before it costs you. 23 fraud attempts blocked this month.',
                                color: 'var(--color-info)',
                            },
                            {
                                icon: '🔬',
                                title: 'Damage Origin Detection',
                                desc: '6-signal scoring engine: temporal, pattern, wear, batch, behavioral, consistency. Know if it\'s a defect or customer damage.',
                                color: 'var(--color-warning)',
                            },
                        ].map((f, i) => (
                            <div key={i} className={`feature-card glass-card animate-fade-in-up delay-${i + 1}`}>
                                <div className="feature-icon" style={{ background: `${f.color}15`, color: f.color }}>{f.icon}</div>
                                <h3 className="feature-title">{f.title}</h3>
                                <p className="feature-desc">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pipeline Architecture */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title animate-fade-in-up">
                        End-to-End <span className="text-gradient">Pipeline</span>
                    </h2>
                    <p className="section-subtitle animate-fade-in-up delay-1">Every return flows through our AI engine in real-time</p>
                    <div className="pipeline">
                        {[
                            { step: '01', title: 'Order Lookup', desc: 'Customer enters order ID or email', icon: '🔍' },
                            { step: '02', title: 'Item Selection', desc: 'Pick items & smart reason categories', icon: '📦' },
                            { step: '03', title: 'AI Photo Scan', desc: 'Category-adaptive guided capture', icon: '📸' },
                            { step: '04', title: 'Damage Analysis', desc: '6-signal origin detection engine', icon: '🔬' },
                            { step: '05', title: 'Smart Resolution', desc: 'Exchange nudge > credit > refund', icon: '🔄' },
                            { step: '06', title: 'Instant Confirm', desc: 'QR code, pickup, live tracking', icon: '✅' },
                        ].map((s, i) => (
                            <div key={i} className={`pipeline-step animate-fade-in-up delay-${i + 1}`}>
                                <div className="pipeline-step-number">{s.step}</div>
                                <div className="pipeline-step-icon">{s.icon}</div>
                                <h4 className="pipeline-step-title">{s.title}</h4>
                                <p className="pipeline-step-desc">{s.desc}</p>
                                {i < 5 && <div className="pipeline-connector"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-card glass animate-fade-in-up">
                        <h2 className="cta-title">Ready to see it in action?</h2>
                        <p className="cta-subtitle">Experience the complete customer return flow or explore the brand dashboard.</p>
                        <div className="cta-actions">
                            <button className="btn btn-primary btn-lg" onClick={() => onNavigate('#/return')}>
                                🛒 Start a Return
                            </button>
                            <button className="btn btn-gold btn-lg" onClick={() => onNavigate('#/dashboard')}>
                                📊 View Dashboard
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container footer-inner">
                    <div className="footer-logo">
                        <span className="logo-icon">🍃</span>
                        <span className="logo-text">Open<span className="text-gradient">Leaf</span></span>
                    </div>
                    <p className="footer-tagline">Reimagining Returns & Exchanges for Modern D2C Brands</p>
                    <p className="footer-credit">Built with 💚 for HTT Phoenix 2026 Hackathon</p>
                </div>
            </footer>
        </div>
    )
}
