import { useState } from 'react'
import AnalyticsOverview from './AnalyticsOverview'
import ReturnRequests from './ReturnRequests'
import PolicyEngine from './PolicyEngine'
import './Dashboard.css'

const TABS = [
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'requests', label: 'Return Requests', icon: '📋' },
    { id: 'policy', label: 'Policy Engine', icon: '⚙️' },
]

export default function Dashboard({ onNavigate }) {
    const [activeTab, setActiveTab] = useState('analytics')

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-logo" onClick={() => onNavigate('#/')}>
                    <span>🍃</span>
                    <span className="logo-text">Open<span className="text-gradient">Leaf</span></span>
                </div>
                <div className="sidebar-subtitle">Brand Dashboard</div>

                <nav className="sidebar-nav">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            className={`sidebar-tab ${activeTab === tab.id ? 'sidebar-tab-active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <span className="sidebar-tab-icon">{tab.icon}</span>
                            <span className="sidebar-tab-label">{tab.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={() => onNavigate('#/return')}>
                        🛒 Customer View
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: 'var(--space-2)' }} onClick={() => onNavigate('#/')}>
                        🏠 Home
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <div className="dashboard-header">
                    <h1 className="dashboard-title">
                        {TABS.find(t => t.id === activeTab)?.icon} {TABS.find(t => t.id === activeTab)?.label}
                    </h1>
                    <div className="dashboard-header-actions">
                        <span className="badge badge-green">Live</span>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                            Last updated: just now
                        </span>
                    </div>
                </div>

                <div className="dashboard-content">
                    {activeTab === 'analytics' && <AnalyticsOverview />}
                    {activeTab === 'requests' && <ReturnRequests />}
                    {activeTab === 'policy' && <PolicyEngine />}
                </div>
            </main>
        </div>
    )
}
