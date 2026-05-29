import { useState, useEffect } from 'react'

export default function ReturnRequests() {
    const [expandedRow, setExpandedRow] = useState(null)
    const [filter, setFilter] = useState('all')
    const [returns, setReturns] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchReturns = async () => {
            try {
                const url = filter === 'all' ? '/api/returns' : `/api/returns?status=${filter}`
                const res = await fetch(url)
                const data = await res.json()
                setReturns(data)
            } catch (err) {
                console.error('Failed to fetch returns:', err)
            }
            setLoading(false)
        }
        fetchReturns()
    }, [filter])

    const filtered = returns

    const getStatusBadge = (status) => {
        const map = {
            auto_approved: { label: '✅ Auto-Approved', cls: 'status-auto-approved' },
            flagged: { label: '⚠️ Flagged', cls: 'status-flagged' },
            processing: { label: '⏳ Processing', cls: 'status-processing' },
        }
        const s = map[status] || { label: status, cls: '' }
        return <span className={`status-badge ${s.cls}`}>{s.label}</span>
    }

    const getRiskClass = (score) => {
        if (score <= 20) return 'risk-low'
        if (score <= 50) return 'risk-medium'
        return 'risk-high'
    }

    const getResolutionLabel = (res) => {
        const map = {
            exchange: '🔄 Exchange',
            store_credit: '💳 Credit',
            refund: '💰 Refund',
            pending: '⏳ Pending',
        }
        return map[res] || res
    }

    return (
        <div className="animate-fade-in-up">
            {/* Filters */}
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
                {[
                    { id: 'all', label: 'All' },
                    { id: 'auto_approved', label: 'Auto-Approved' },
                    { id: 'flagged', label: 'Flagged' },
                    { id: 'processing', label: 'Processing' },
                ].map(f => (
                    <button
                        key={f.id}
                        className={`btn ${filter === f.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        onClick={() => setFilter(f.id)}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="chart-card" style={{ padding: 0, overflow: 'hidden' }}>
                <table className="requests-table">
                    <thead>
                        <tr>
                            <th>Return ID</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Reason</th>
                            <th>AI Risk</th>
                            <th>Status</th>
                            <th>Resolution</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(ret => (
                            <>
                                <tr
                                    key={ret.id}
                                    onClick={() => setExpandedRow(expandedRow === ret.id ? null : ret.id)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 'var(--text-xs)' }}>
                                        {ret.id}
                                    </td>
                                    <td>{ret.customer}</td>
                                    <td style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {ret.product}
                                    </td>
                                    <td style={{ fontSize: 'var(--text-xs)' }}>{ret.reason}</td>
                                    <td>
                                        <div className={`risk-score ${getRiskClass(ret.aiRiskScore)}`}>
                                            {ret.aiRiskScore}
                                        </div>
                                    </td>
                                    <td>{getStatusBadge(ret.status)}</td>
                                    <td style={{ fontSize: 'var(--text-xs)' }}>{getResolutionLabel(ret.resolution)}</td>
                                    <td style={{ fontWeight: 600 }}>₹{ret.amount.toLocaleString()}</td>
                                </tr>

                                {/* Expanded Row — Damage Origin */}
                                {expandedRow === ret.id && (
                                    <tr key={`${ret.id}-expand`}>
                                        <td colSpan={8} style={{ padding: 0 }}>
                                            <div className="request-expand animate-fade-in">
                                                <div style={{ marginBottom: 'var(--space-3)' }}>
                                                    <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                                                        🔬 Damage Origin Analysis —{' '}
                                                        <span style={{
                                                            color: ret.damageOrigin.verdict === 'manufacturing_defect' ? 'var(--color-accent)'
                                                                : ret.damageOrigin.verdict === 'uncertain' ? 'var(--color-warning)'
                                                                    : 'var(--color-info)'
                                                        }}>
                                                            {ret.damageOrigin.confidence}% {ret.damageOrigin.verdict.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                        </span>
                                                    </span>
                                                </div>
                                                <div className="expand-signals">
                                                    {Object.entries(ret.damageOrigin.signals).map(([key, signal]) => (
                                                        <div key={key} className="expand-signal">
                                                            <span>{signal.icon || '📊'}</span>
                                                            <span style={{ fontWeight: 500 }}>{signal.label || key}</span>
                                                            <span style={{ color: 'var(--color-text-muted)', flex: 1, textAlign: 'right', marginRight: 'var(--space-2)' }}>
                                                                {signal.detail}
                                                            </span>
                                                            <span className="expand-signal-score" style={{
                                                                color: signal.status === 'pass' ? 'var(--color-accent)'
                                                                    : signal.status === 'warn' ? 'var(--color-warning)'
                                                                        : 'var(--color-danger)',
                                                            }}>
                                                                {signal.status === 'pass' ? '✅' : signal.status === 'warn' ? '⚠️' : '❌'} {signal.score}%
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
