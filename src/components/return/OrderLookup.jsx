import { useState } from 'react'

export default function OrderLookup({ returnData, updateData, onNext }) {
    const [query, setQuery] = useState('')
    const [searching, setSearching] = useState(false)
    const [found, setFound] = useState(false)
    const [error, setError] = useState('')

    const handleSearch = async () => {
        if (!query.trim()) return
        setSearching(true)
        setError('')

        try {
            const res = await fetch(`/api/orders/lookup?query=${encodeURIComponent(query.trim())}`)
            if (!res.ok) {
                setError('Order not found. Try: ORD-2024-78432 or rahul.sharma@email.com')
                setSearching(false)
                return
            }
            const order = await res.json()
            updateData('order', order)
            setFound(true)
        } catch (err) {
            setError('Could not connect to server. Is the backend running?')
        }
        setSearching(false)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch()
    }

    return (
        <div className="step-card">
            <h2 className="step-title">🔍 Find Your Order</h2>
            <p className="step-subtitle">Enter your order ID or email address to begin</p>

            <div className="order-lookup-form">
                <div className="lookup-input-group">
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Order ID (e.g. ORD-2024-78432) or email"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        className="btn btn-primary"
                        onClick={handleSearch}
                        disabled={searching || !query.trim()}
                    >
                        {searching ? '⏳ Searching...' : '🔍 Look Up'}
                    </button>
                </div>

                {error && (
                    <div style={{ color: 'var(--color-danger)', fontSize: 'var(--text-sm)', padding: 'var(--space-3)' }}>
                        {error}
                    </div>
                )}

                {found && returnData.order && (
                    <div className="order-found">
                        <div className="order-info">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                                <span className="badge badge-green">✓ Order Found</span>
                            </div>
                            <div className="order-info-row">
                                <span className="order-info-label">Order ID</span>
                                <span className="order-info-value">{returnData.order.id}</span>
                            </div>
                            <div className="order-info-row">
                                <span className="order-info-label">Customer</span>
                                <span className="order-info-value">{returnData.order.customerName}</span>
                            </div>
                            <div className="order-info-row">
                                <span className="order-info-label">Order Date</span>
                                <span className="order-info-value">{returnData.order.date}</span>
                            </div>
                            <div className="order-info-row">
                                <span className="order-info-label">Delivered On</span>
                                <span className="order-info-value">{returnData.order.deliveryDate}</span>
                            </div>
                            <div className="order-info-row">
                                <span className="order-info-label">Items</span>
                                <span className="order-info-value">{returnData.order.items.length} item(s)</span>
                            </div>
                            <div className="order-info-row">
                                <span className="order-info-label">Total</span>
                                <span className="order-info-value" style={{ color: 'var(--color-accent)' }}>₹{returnData.order.total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="step-actions">
                <div></div>
                <button
                    className="btn btn-primary btn-lg"
                    onClick={onNext}
                    disabled={!found}
                >
                    Continue →
                </button>
            </div>
        </div>
    )
}
