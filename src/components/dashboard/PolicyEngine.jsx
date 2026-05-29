import { useState } from 'react'
import { POLICY_DEFAULTS } from '../../data/mockData'

export default function PolicyEngine() {
    const [policy, setPolicy] = useState(POLICY_DEFAULTS)

    const updatePolicy = (key, value) => {
        setPolicy(prev => ({ ...prev, [key]: value }))
    }

    const updateCategory = (cat, key, value) => {
        setPolicy(prev => ({
            ...prev,
            categories: {
                ...prev.categories,
                [cat]: { ...prev.categories[cat], [key]: value }
            }
        }))
    }

    return (
        <div className="animate-fade-in-up">
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)' }}>
                Configure your return policies. Changes apply in real-time to the AI engine.
            </p>

            <div className="policy-grid">
                {/* Global Thresholds */}
                <div className="policy-card">
                    <div className="policy-card-title">🎯 AI Thresholds</div>
                    <div className="policy-slider-wrapper">
                        <div className="policy-slider-item">
                            <div className="policy-slider-header">
                                <span className="policy-slider-label">Auto-Approve Threshold</span>
                                <span className="policy-slider-value">{policy.autoApproveThreshold}%</span>
                            </div>
                            <div className="policy-slider">
                                <input
                                    type="range"
                                    min="30"
                                    max="95"
                                    value={policy.autoApproveThreshold}
                                    onChange={e => updatePolicy('autoApproveThreshold', parseInt(e.target.value))}
                                />
                            </div>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                                Returns scoring above this are auto-approved
                            </span>
                        </div>

                        <div className="policy-slider-item">
                            <div className="policy-slider-header">
                                <span className="policy-slider-label">Fraud Risk Sensitivity</span>
                                <span className="policy-slider-value">{policy.fraudRiskSensitivity}%</span>
                            </div>
                            <div className="policy-slider">
                                <input
                                    type="range"
                                    min="20"
                                    max="90"
                                    value={policy.fraudRiskSensitivity}
                                    onChange={e => updatePolicy('fraudRiskSensitivity', parseInt(e.target.value))}
                                />
                            </div>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                                Higher = more aggressive fraud detection
                            </span>
                        </div>
                    </div>
                </div>

                {/* Exchange Incentives */}
                <div className="policy-card">
                    <div className="policy-card-title">🎁 Exchange Incentives</div>
                    <div className="policy-slider-wrapper">
                        <div className="policy-slider-item">
                            <div className="policy-slider-header">
                                <span className="policy-slider-label">Store Credit Bonus</span>
                                <span className="policy-slider-value">{policy.exchangeIncentivePercent}%</span>
                            </div>
                            <div className="policy-slider">
                                <input
                                    type="range"
                                    min="0"
                                    max="30"
                                    value={policy.exchangeIncentivePercent}
                                    onChange={e => updatePolicy('exchangeIncentivePercent', parseInt(e.target.value))}
                                />
                            </div>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                                Extra bonus on store credit to incentivize over refund
                            </span>
                        </div>

                        <div className="policy-slider-item">
                            <div className="policy-slider-header">
                                <span className="policy-slider-label">Return Window</span>
                                <span className="policy-slider-value">{policy.returnWindowDays} days</span>
                            </div>
                            <div className="policy-slider">
                                <input
                                    type="range"
                                    min="3"
                                    max="30"
                                    value={policy.returnWindowDays}
                                    onChange={e => updatePolicy('returnWindowDays', parseInt(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="policy-slider-item">
                            <div className="policy-slider-header">
                                <span className="policy-slider-label">Max Returns/Customer/Month</span>
                                <span className="policy-slider-value">{policy.maxReturnsPerMonth}</span>
                            </div>
                            <div className="policy-slider">
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={policy.maxReturnsPerMonth}
                                    onChange={e => updatePolicy('maxReturnsPerMonth', parseInt(e.target.value))}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Toggles */}
                <div className="policy-card">
                    <div className="policy-card-title">🔒 Security Controls</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                        <div className="policy-toggle">
                            <span>Require Photo Verification</span>
                            <div
                                className={`toggle-switch ${policy.requirePhotos ? 'toggle-on' : ''}`}
                                onClick={() => updatePolicy('requirePhotos', !policy.requirePhotos)}
                            ></div>
                        </div>
                        <div className="policy-toggle">
                            <span>Enable Damage Origin Analysis</span>
                            <div className="toggle-switch toggle-on"></div>
                        </div>
                        <div className="policy-toggle">
                            <span>Batch QC Cross-Reference</span>
                            <div className="toggle-switch toggle-on"></div>
                        </div>
                        <div className="policy-toggle">
                            <span>Behavioral Fraud Scoring</span>
                            <div className="toggle-switch toggle-on"></div>
                        </div>
                    </div>
                </div>

                {/* Category-Specific Rules */}
                <div className="policy-card">
                    <div className="policy-card-title">📂 Category Rules</div>
                    <table className="category-rules">
                        <thead>
                            <tr>
                                <th>Category</th>
                                <th>Window</th>
                                <th>Bonus %</th>
                                <th>Photos</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(policy.categories).map(([cat, rules]) => (
                                <tr key={cat}>
                                    <td style={{ textTransform: 'capitalize', fontWeight: 600 }}>{cat}</td>
                                    <td>
                                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-accent)' }}>
                                            {rules.returnWindow}d
                                        </span>
                                    </td>
                                    <td>
                                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-gold-300)' }}>
                                            {rules.exchangeIncentive}%
                                        </span>
                                    </td>
                                    <td>
                                        <span style={{ color: rules.requirePhotos ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>
                                            {rules.requirePhotos ? '✅' : '❌'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Save Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-6)', gap: 'var(--space-3)' }}>
                <button className="btn btn-secondary">Reset to Default</button>
                <button className="btn btn-primary">💾 Save Policy</button>
            </div>
        </div>
    )
}
