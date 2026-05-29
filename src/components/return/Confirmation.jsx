import { useState, useEffect } from 'react'

export default function Confirmation({ returnData, onNavigate }) {
    const [showDetails, setShowDetails] = useState(false)

    useEffect(() => {
        setTimeout(() => setShowDetails(true), 800)
    }, [])

    const resolution = returnData.resolution
    const selectedItem = returnData.selectedItems?.[0]
    const order = returnData.order

    const resolutionLabels = {
        exchange: '🔄 Exchange',
        store_credit: '💳 Store Credit',
        refund: '💰 Refund',
    }

    const returnId = `RET-${Date.now().toString().slice(-6)}`

    return (
        <div className="step-card confirm-card">
            <div className="confirm-icon">🎉</div>
            <h2 className="confirm-title">
                <span className="text-gradient">All Set!</span>
            </h2>
            <p className="confirm-subtitle">
                Your return has been processed successfully.
            </p>

            {showDetails && (
                <div className="animate-fade-in-up">
                    {/* Return Details */}
                    <div className="confirm-details">
                        <div className="confirm-detail-row">
                            <span className="confirm-detail-label">Return ID</span>
                            <span className="confirm-detail-value" style={{ fontFamily: 'var(--font-mono)' }}>{returnId}</span>
                        </div>
                        <div className="confirm-detail-row">
                            <span className="confirm-detail-label">Order</span>
                            <span className="confirm-detail-value">{order?.id}</span>
                        </div>
                        <div className="confirm-detail-row">
                            <span className="confirm-detail-label">Item</span>
                            <span className="confirm-detail-value">{selectedItem?.name}</span>
                        </div>
                        <div className="confirm-detail-row">
                            <span className="confirm-detail-label">Resolution</span>
                            <span className="confirm-detail-value" style={{ color: 'var(--color-accent)' }}>
                                {resolutionLabels[resolution?.type]}
                            </span>
                        </div>
                        <div className="confirm-detail-row">
                            <span className="confirm-detail-label">Amount</span>
                            <span className="confirm-detail-value" style={{ color: 'var(--color-accent)' }}>
                                ₹{resolution?.amount?.toLocaleString()}
                                {resolution?.type === 'store_credit' && (
                                    <span style={{ color: 'var(--color-gold-300)', fontSize: 'var(--text-xs)', marginLeft: 'var(--space-2)' }}>
                                        (includes bonus!)
                                    </span>
                                )}
                            </span>
                        </div>
                        {resolution?.exchangeItem && (
                            <div className="confirm-detail-row">
                                <span className="confirm-detail-label">Exchange For</span>
                                <span className="confirm-detail-value">
                                    {resolution.exchangeItem.name} · {resolution.exchangeItem.color}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* QR for drop-off */}
                    <div className="qr-section animate-fade-in-up delay-1">
                        <div className="qr-code">📱</div>
                        <div className="qr-info">
                            <h4>Drop-off QR Code</h4>
                            <p>Show this QR at any partner drop-off point, or schedule a pickup below.</p>
                            <button className="btn btn-secondary btn-sm" style={{ marginTop: 'var(--space-3)' }}>
                                📅 Schedule Pickup Instead
                            </button>
                        </div>
                    </div>

                    {/* Tracking Timeline */}
                    <div style={{ marginBottom: 'var(--space-2)', fontWeight: 700, fontSize: 'var(--text-sm)', textAlign: 'left' }}>
                        📍 Tracking Timeline
                    </div>
                    <div className="tracking-timeline animate-fade-in-up delay-2">
                        <div className="timeline-item timeline-done">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-title">Return Initiated</div>
                                <div className="timeline-desc">Just now</div>
                            </div>
                        </div>
                        <div className="timeline-item timeline-active">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-title">AI Verification Complete</div>
                                <div className="timeline-desc">Auto-approved in 4.2 seconds</div>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-title">Awaiting Item Drop-off / Pickup</div>
                                <div className="timeline-desc">Use QR code or schedule pickup</div>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-title">
                                    {resolution?.type === 'exchange' ? 'Replacement Shipped' :
                                        resolution?.type === 'store_credit' ? 'Credit Applied' : 'Refund Processed'}
                                </div>
                                <div className="timeline-desc">
                                    {resolution?.type === 'exchange' ? 'Expected within 2-3 business days' :
                                        resolution?.type === 'store_credit' ? 'Instant — already in your wallet' : '5-7 business days'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', marginTop: 'var(--space-6)' }}>
                        <button className="btn btn-primary btn-lg" onClick={() => onNavigate('#/')}>
                            🏠 Back to Home
                        </button>
                        <button className="btn btn-secondary btn-lg" onClick={() => onNavigate('#/dashboard')}>
                            📊 View Dashboard
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
