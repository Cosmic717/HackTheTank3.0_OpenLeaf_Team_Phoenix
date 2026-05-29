import { useState } from 'react'
import { EXCHANGE_SUGGESTIONS } from '../../data/mockData'

export default function SmartResolution({ returnData, updateData, onNext, onBack }) {
    const [resolution, setResolution] = useState(null)
    const [selectedExchange, setSelectedExchange] = useState(null)

    const selectedItem = returnData.selectedItems?.[0]
    if (!selectedItem) return null

    const exchanges = EXCHANGE_SUGGESTIONS[selectedItem.productId || selectedItem.id] || []
    const storeCreditBonus = Math.round(selectedItem.price * 0.10)

    const handleSelect = (type) => {
        setResolution(type)
        if (type !== 'exchange') {
            setSelectedExchange(null)
        }
    }

    const handleNext = () => {
        updateData('resolution', {
            type: resolution,
            exchangeItem: selectedExchange,
            amount: resolution === 'store_credit'
                ? selectedItem.price + storeCreditBonus
                : selectedItem.price,
        })
        onNext()
    }

    const canProceed = resolution && (resolution !== 'exchange' || selectedExchange)

    return (
        <div className="step-card">
            <h2 className="step-title">🔄 Choose Your Resolution</h2>
            <p className="step-subtitle">
                Your return for <strong>{selectedItem.name}</strong> has been approved! How would you like to proceed?
            </p>

            <div className="resolution-options">
                {/* Exchange — Recommended */}
                <div
                    className={`resolution-card resolution-recommended ${resolution === 'exchange' ? 'resolution-selected' : ''}`}
                    onClick={() => handleSelect('exchange')}
                >
                    <div className="resolution-recommended-badge">⭐ RECOMMENDED</div>
                    <div className="resolution-header">
                        <span className="resolution-icon">🔄</span>
                        <span className="resolution-title">Exchange for Similar Item</span>
                    </div>
                    <p className="resolution-desc">
                        Swap for a different size, color, or similar product. Get it delivered within 2-3 days.
                        Same value — no extra cost.
                    </p>
                    <div className="resolution-highlight">
                        ⚡ Fastest option — ships within 24 hours
                    </div>

                    {resolution === 'exchange' && (
                        <div className="exchange-suggestions animate-fade-in">
                            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', width: '100%' }}>
                                Pick a replacement:
                            </div>
                            {exchanges.map(item => (
                                <div
                                    key={item.id}
                                    className={`exchange-item ${selectedExchange?.id === item.id ? 'exchange-selected' : ''}`}
                                    onClick={(e) => { e.stopPropagation(); setSelectedExchange(item) }}
                                >
                                    <span className="exchange-item-image">{item.image}</span>
                                    <span className="exchange-item-name">{item.name}</span>
                                    <span className="exchange-item-attr">
                                        {item.color}{item.size ? ` · ${item.size}` : ''}
                                    </span>
                                    <span className="exchange-item-match">{item.match}% match</span>
                                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                                        ₹{item.price.toLocaleString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Store Credit */}
                <div
                    className={`resolution-card ${resolution === 'store_credit' ? 'resolution-selected' : ''}`}
                    onClick={() => handleSelect('store_credit')}
                >
                    <div className="resolution-header">
                        <span className="resolution-icon">💳</span>
                        <span className="resolution-title">Store Credit</span>
                    </div>
                    <p className="resolution-desc">
                        Get instant store credit to use on any future purchase. No expiry.
                    </p>
                    <div className="resolution-highlight">
                        🎁 Get ₹{storeCreditBonus.toLocaleString()} extra! Total: ₹{(selectedItem.price + storeCreditBonus).toLocaleString()}
                    </div>
                </div>

                {/* Refund */}
                <div
                    className={`resolution-card ${resolution === 'refund' ? 'resolution-selected' : ''}`}
                    onClick={() => handleSelect('refund')}
                >
                    <div className="resolution-header">
                        <span className="resolution-icon">💰</span>
                        <span className="resolution-title">Full Refund</span>
                    </div>
                    <p className="resolution-desc">
                        Refund ₹{selectedItem.price.toLocaleString()} to your original payment method.
                    </p>
                    <div style={{
                        fontSize: 'var(--text-xs)',
                        color: 'var(--color-text-muted)',
                        marginTop: 'var(--space-3)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-2)',
                    }}>
                        ⏳ Processing time: 5-7 business days
                    </div>
                </div>
            </div>

            <div className="step-actions">
                <button className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={handleNext} disabled={!canProceed}>
                    Confirm Resolution →
                </button>
            </div>
        </div>
    )
}
