import { useState, useEffect } from 'react'
import { PHOTO_REQUIREMENTS, DAMAGE_ORIGIN_SIGNALS } from '../../data/mockData'

export default function PhotoVerification({ returnData, updateData, onNext, onBack }) {
    const [photos, setPhotos] = useState({})
    const [scanning, setScanning] = useState(false)
    const [scanComplete, setScanComplete] = useState(false)
    const [scanProgress, setScanProgress] = useState([])
    const [damageResult, setDamageResult] = useState(null)
    const [followUpRequested, setFollowUpRequested] = useState(false)

    const selectedItem = returnData.selectedItems?.[0]
    if (!selectedItem) return null

    const getItemKey = (item) => item.productId || item.id
    const categoryKey = selectedItem.category?.toLowerCase()
    const photoReqs = PHOTO_REQUIREMENTS[categoryKey]
    if (!photoReqs) return null

    const allPhotosUploaded = Object.keys(photos).length >= photoReqs.count

    const handlePhotoClick = (angleId) => {
        // Simulate photo upload
        setPhotos(prev => ({
            ...prev,
            [angleId]: { uploaded: true, timestamp: new Date().toISOString() }
        }))
    }

    const runAIScan = () => {
        setScanning(true)
        setScanProgress([])

        const scanSteps = [
            { label: 'Analyzing image quality...', delay: 600 },
            { label: 'Matching against original listing...', delay: 1200 },
            { label: 'Detecting damage patterns...', delay: 1800 },
            { label: 'Running wear analysis...', delay: 2400 },
            { label: 'Computing damage origin score...', delay: 3000 },
            { label: 'Generating verdict...', delay: 3600 },
        ]

        scanSteps.forEach((step, i) => {
            setTimeout(() => {
                setScanProgress(prev => [...prev, { ...step, status: 'done' }])
            }, step.delay)
        })

        // Determine result based on return reason
        const reason = returnData.reasons?.[getItemKey(selectedItem)]
        const isDefect = ['defective', 'damaged_shipping', 'missing_parts', 'wrong_item'].includes(reason)
        const daysSinceDelivery = 1; // Simulated

        setTimeout(() => {
            const result = {
                condition: isDefect ? 'Good — Manufacturing Defect Found' : 'Good — No Visible Damage',
                matchConfidence: isDefect ? 94 : 97,
                autoApproved: true,
                damageOrigin: {
                    verdict: isDefect ? 'Manufacturing Defect' : 'Not Applicable',
                    confidence: isDefect ? 87 : 92,
                    verdictColor: isDefect ? 'var(--color-accent)' : 'var(--color-info)',
                    signals: {
                        temporal: {
                            icon: '⏱️',
                            label: 'Temporal Analysis',
                            score: isDefect ? 92 : 80,
                            status: 'pass',
                            detail: `Reported ${daysSinceDelivery} day(s) after delivery`,
                        },
                        pattern: {
                            icon: '🔍',
                            label: 'Damage Pattern',
                            score: isDefect ? 88 : 0,
                            status: isDefect ? 'pass' : 'pass',
                            detail: isDefect ? 'Stitching irregularity (systematic)' : 'No damage detected',
                        },
                        wear: {
                            icon: '📸',
                            label: 'Wear Analysis',
                            score: 95,
                            status: 'pass',
                            detail: 'No signs of use detected',
                        },
                        batch: {
                            icon: '🧾',
                            label: 'Batch Cross-Ref',
                            score: isDefect ? 65 : 90,
                            status: isDefect ? 'warn' : 'pass',
                            detail: isDefect ? '2 other returns from same batch' : 'No other returns from batch',
                        },
                        behavioral: {
                            icon: '👤',
                            label: 'Behavioral Score',
                            score: returnData.order.previousReturns === 0 ? 98 : 40,
                            status: returnData.order.previousReturns === 0 ? 'pass' : 'warn',
                            detail: returnData.order.previousReturns === 0
                                ? `First-time returner, ${returnData.order.accountAge}mo account`
                                : `${returnData.order.previousReturns} returns in ${returnData.order.accountAge}mo`,
                        },
                        consistency: {
                            icon: '📋',
                            label: 'Reason Consistency',
                            score: 90,
                            status: 'pass',
                            detail: 'Reason matches photo evidence',
                        },
                    },
                },
            }

            setDamageResult(result)
            setScanComplete(true)
            setScanning(false)

            updateData('aiResults', result)
            updateData('damageOrigin', result.damageOrigin)
        }, 4200)
    }

    const handleNext = () => {
        updateData('photos', photos)
        onNext()
    }

    return (
        <div className="step-card">
            <h2 className="step-title">📸 AI Photo Verification</h2>
            <p className="step-subtitle">
                Upload {photoReqs.count} photos of your <strong>{selectedItem.name}</strong> — our AI will analyze them instantly
            </p>

            {/* Category badge */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
                <span className="badge badge-blue">
                    {selectedItem.category.toUpperCase()} — {photoReqs.count} photos required
                </span>
            </div>

            {/* Photo grid */}
            <div className="photo-grid">
                {photoReqs.angles.map((angle) => (
                    <div
                        key={angle.id}
                        className={`photo-slot ${photos[angle.id] ? 'photo-uploaded' : ''}`}
                        onClick={() => handlePhotoClick(angle.id)}
                    >
                        {photos[angle.id] ? (
                            <>
                                <div className="photo-overlay">
                                    <span style={{ fontSize: '2rem' }}>✅</span>
                                </div>
                                <span className="photo-slot-icon" style={{ opacity: 0.3 }}>{angle.icon}</span>
                                <span className="photo-slot-label" style={{ opacity: 0.3 }}>{angle.label}</span>
                            </>
                        ) : (
                            <>
                                <span className="photo-slot-icon">{angle.icon}</span>
                                <span className="photo-slot-label">{angle.label}</span>
                                <span className="photo-slot-desc">{angle.description}</span>
                                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', marginTop: 'var(--space-2)' }}>
                                    Tap to capture
                                </span>
                            </>
                        )}
                    </div>
                ))}
            </div>

            {/* Follow-up request simulation */}
            {allPhotosUploaded && !scanning && !scanComplete && !followUpRequested && (
                <div className="ai-analysis animate-fade-in-up" style={{ marginTop: 'var(--space-6)' }}>
                    <div className="ai-analysis-title">
                        <span>🤖</span> AI Pre-Check
                    </div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                        All {photoReqs.count} photos uploaded. Ready for full AI analysis.
                    </p>
                    <button className="btn btn-primary" onClick={runAIScan}>
                        🔬 Run AI Analysis
                    </button>
                </div>
            )}

            {/* Scanning progress */}
            {scanning && (
                <div className="ai-analysis animate-fade-in-up">
                    <div className="ai-analysis-title">
                        <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⚙️</span>
                        AI Scanning in Progress...
                    </div>
                    <div className="ai-scan-progress">
                        {scanProgress.map((step, i) => (
                            <div key={i} className="ai-scan-item animate-fade-in">
                                <div className={`ai-scan-dot ${step.status === 'done' ? 'pass' : 'scanning'}`}></div>
                                <span className="ai-scan-label">{step.label}</span>
                                <span className="ai-scan-status" style={{ color: 'var(--color-accent)' }}>✓</span>
                            </div>
                        ))}
                        {scanProgress.length < 6 && (
                            <div className="ai-scan-item">
                                <div className="ai-scan-dot scanning"></div>
                                <span className="ai-scan-label" style={{ color: 'var(--color-text-muted)' }}>Processing...</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Scan Results */}
            {scanComplete && damageResult && (
                <div className="animate-fade-in-up">
                    {/* Condition Result */}
                    <div className="ai-analysis" style={{ borderColor: 'rgba(76, 223, 139, 0.3)' }}>
                        <div className="ai-analysis-title">
                            <span>✅</span> AI Verification Complete
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>Condition</span>
                                <span style={{ fontWeight: 600 }}>{damageResult.condition}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>Match Confidence</span>
                                <span style={{ fontWeight: 600, color: 'var(--color-accent)' }}>{damageResult.matchConfidence}%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>Decision</span>
                                <span className="badge badge-green">Auto-Approved ✓</span>
                            </div>
                        </div>
                    </div>

                    {/* Damage Origin Score */}
                    <div className="damage-origin animate-fade-in-up delay-1">
                        <div className="damage-origin-header">
                            <div>
                                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-1)' }}>
                                    DAMAGE ORIGIN ANALYSIS
                                </div>
                                <div className="damage-origin-verdict">
                                    <span style={{ color: damageResult.damageOrigin.verdictColor }}>
                                        {damageResult.damageOrigin.confidence}% {damageResult.damageOrigin.verdict}
                                    </span>
                                </div>
                            </div>
                            <div style={{
                                width: 56, height: 56, borderRadius: '50%',
                                background: `conic-gradient(${damageResult.damageOrigin.verdictColor} ${damageResult.damageOrigin.confidence}%, var(--color-bg-card) 0)`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <div style={{
                                    width: 44, height: 44, borderRadius: '50%',
                                    background: 'var(--color-bg-tertiary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 'var(--text-sm)', fontWeight: 700,
                                }}>
                                    {damageResult.damageOrigin.confidence}%
                                </div>
                            </div>
                        </div>

                        <div className="damage-origin-signals">
                            {Object.entries(damageResult.damageOrigin.signals).map(([key, signal]) => (
                                <div key={key} className="signal-row">
                                    <span className="signal-icon">{signal.icon}</span>
                                    <span className="signal-label">{signal.label}</span>
                                    <span className="signal-detail">{signal.detail}</span>
                                    <span className="signal-status" style={{
                                        color: signal.status === 'pass' ? 'var(--color-accent)'
                                            : signal.status === 'warn' ? 'var(--color-warning)'
                                                : 'var(--color-danger)'
                                    }}>
                                        {signal.status === 'pass' ? '✅' : signal.status === 'warn' ? '⚠️' : '❌'} {signal.score}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="step-actions">
                <button className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={handleNext} disabled={!scanComplete}>
                    Continue →
                </button>
            </div>
        </div>
    )
}
