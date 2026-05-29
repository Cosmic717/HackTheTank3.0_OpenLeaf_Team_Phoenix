import { useState, useEffect } from 'react'
import { DASHBOARD_ANALYTICS } from '../../data/mockData'

function AnimatedNumber({ target, prefix = '', suffix = '', duration = 1500 }) {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const start = performance.now()
        const animate = (now) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
            setCurrent(Math.round(target * eased))
            if (progress < 1) requestAnimationFrame(animate)
        }
        requestAnimationFrame(animate)
    }, [target, duration])

    return <span>{prefix}{current.toLocaleString()}{suffix}</span>
}

export default function AnalyticsOverview() {
    const data = DASHBOARD_ANALYTICS

    return (
        <div className="animate-fade-in-up">
            {/* Metrics */}
            <div className="metrics-grid">
                <div className="metric-card">
                    <div className="metric-label">Revenue Saved</div>
                    <div className="metric-value text-gradient">
                        <AnimatedNumber target={data.revenueSaved} prefix="₹" />
                    </div>
                    <div className="metric-trend positive">↑ {data.revenueSavedTrend}% vs last month</div>
                </div>

                <div className="metric-card">
                    <div className="metric-label">Return Rate</div>
                    <div className="metric-value">
                        <AnimatedNumber target={data.returnRate * 10} suffix="%" duration={1000} />
                    </div>
                    <div className="metric-trend positive">↓ {Math.abs(data.returnRateTrend)}% improvement</div>
                </div>

                <div className="metric-card">
                    <div className="metric-label">Fraud Blocked</div>
                    <div className="metric-value" style={{ color: 'var(--color-danger)' }}>
                        <AnimatedNumber target={data.fraudBlocked} />
                    </div>
                    <div className="metric-trend positive">₹{(data.fraudBlockedAmount / 1000).toFixed(0)}K saved</div>
                </div>

                <div className="metric-card">
                    <div className="metric-label">Avg Resolution Time</div>
                    <div className="metric-value text-gradient-gold">{data.avgResolutionTime}</div>
                    <div className="metric-trend positive">Was {data.avgResolutionTimePrev}</div>
                </div>

                <div className="metric-card">
                    <div className="metric-label">Customer Satisfaction</div>
                    <div className="metric-value text-gradient">
                        <AnimatedNumber target={47} suffix="" duration={1200} />
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>/50</span>
                    </div>
                    <div className="metric-trend positive">↑ {data.csatTrend}% improvement</div>
                </div>

                <div className="metric-card">
                    <div className="metric-label">Auto-Approval Rate</div>
                    <div className="metric-value text-gradient">
                        <AnimatedNumber target={data.autoApprovalRate} suffix="%" />
                    </div>
                    <div className="metric-trend positive">AI-powered instant decisions</div>
                </div>
            </div>

            {/* Charts */}
            <div className="charts-row">
                {/* Resolution Breakdown Donut */}
                <div className="chart-card">
                    <div className="chart-title">Resolution Breakdown</div>
                    <div className="donut-chart">
                        <div className="donut-visual" style={{
                            background: `conic-gradient(
                var(--color-accent) 0% ${data.exchangeRate}%,
                var(--color-gold-400) ${data.exchangeRate}% ${data.exchangeRate + data.storeCreditRate}%,
                var(--color-danger) ${data.exchangeRate + data.storeCreditRate}% 100%
              )`
                        }}>
                            <div className="donut-center">
                                <div className="donut-center-value">{data.totalReturns}</div>
                                <div className="donut-center-label">Total</div>
                            </div>
                        </div>
                        <div className="donut-legend">
                            {data.resolutionBreakdown.map(item => (
                                <div key={item.label} className="donut-legend-item">
                                    <div className="donut-legend-dot" style={{ background: item.color }}></div>
                                    <span>{item.label}</span>
                                    <span className="donut-legend-value">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Monthly Trend Bar Chart */}
                <div className="chart-card">
                    <div className="chart-title">Monthly Returns Trend</div>
                    <div className="bar-chart">
                        {data.monthlyTrend.map((month, i) => {
                            const maxReturns = Math.max(...data.monthlyTrend.map(m => m.returns))
                            const height = (month.returns / maxReturns) * 100
                            return (
                                <div key={month.month} className="bar-group">
                                    <div
                                        className="bar"
                                        style={{
                                            height: `${height}%`,
                                            background: `linear-gradient(180deg, var(--color-accent), var(--color-green-700))`,
                                            animationDelay: `${i * 0.1}s`,
                                        }}
                                    >
                                        <span className="bar-value">{month.returns}</span>
                                    </div>
                                    <span className="bar-label">{month.month}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Revenue saved trend */}
            <div className="chart-card" style={{ marginBottom: 'var(--space-8)' }}>
                <div className="chart-title">Revenue Saved via Exchanges (₹)</div>
                <div className="bar-chart" style={{ height: '160px' }}>
                    {data.monthlyTrend.map((month, i) => {
                        const maxSaved = Math.max(...data.monthlyTrend.map(m => m.saved))
                        const height = (month.saved / maxSaved) * 100
                        return (
                            <div key={month.month} className="bar-group">
                                <div
                                    className="bar"
                                    style={{
                                        height: `${height}%`,
                                        background: `linear-gradient(180deg, var(--color-gold-300), var(--color-gold-500))`,
                                    }}
                                >
                                    <span className="bar-value">₹{(month.saved / 1000).toFixed(0)}K</span>
                                </div>
                                <span className="bar-label">{month.month}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
