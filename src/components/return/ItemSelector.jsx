import { useState } from 'react'
import { RETURN_REASONS } from '../../data/mockData'

export default function ItemSelector({ returnData, updateData, onNext, onBack }) {
    const [selectedItems, setSelectedItems] = useState(returnData.selectedItems || [])
    const [reasons, setReasons] = useState(returnData.reasons || {})

    const order = returnData.order
    if (!order) return null

    const getItemKey = (item) => item.productId || item.id

    const toggleItem = (item) => {
        const key = getItemKey(item)
        const exists = selectedItems.find(s => getItemKey(s) === key)
        if (exists) {
            setSelectedItems(selectedItems.filter(s => getItemKey(s) !== key))
            const newReasons = { ...reasons }
            delete newReasons[key]
            setReasons(newReasons)
        } else {
            setSelectedItems([...selectedItems, item])
        }
    }

    const selectReason = (itemKey, reasonId) => {
        setReasons({ ...reasons, [itemKey]: reasonId })
    }

    const canProceed = selectedItems.length > 0 && selectedItems.every(item => reasons[getItemKey(item)])

    const handleNext = () => {
        updateData('selectedItems', selectedItems)
        updateData('reasons', reasons)
        onNext()
    }

    return (
        <div className="step-card">
            <h2 className="step-title">📦 Select Items to Return</h2>
            <p className="step-subtitle">Choose item(s) from order {order.id} and tell us why</p>

            <div className="items-list">
                {order.items.map((item) => {
                    const key = getItemKey(item)
                    const isSelected = selectedItems.find(s => getItemKey(s) === key)
                    return (
                        <div key={key}>
                            <div
                                className={`item-card ${isSelected ? 'item-selected' : ''}`}
                                onClick={() => toggleItem(item)}
                            >
                                <div className="item-checkbox">
                                    {isSelected && '✓'}
                                </div>
                                <div className="item-image">{item.image || '📦'}</div>
                                <div className="item-info">
                                    <div className="item-name">{item.name}</div>
                                    <div className="item-meta">
                                        <span>{item.color}</span>
                                        {item.size && <span>· {item.size}</span>}
                                        <span>· Qty: {item.quantity}</span>
                                    </div>
                                </div>
                                <div className="item-price">₹{item.price.toLocaleString()}</div>
                            </div>

                            {/* Reason picker for selected item */}
                            {isSelected && (
                                <div className="reason-picker animate-fade-in">
                                    <div className="reason-picker-title">Why are you returning this item?</div>
                                    <div className="reasons-grid">
                                        {RETURN_REASONS.map(reason => (
                                            <div
                                                key={reason.id}
                                                className={`reason-option ${reasons[key] === reason.id ? 'reason-selected' : ''}`}
                                                onClick={(e) => { e.stopPropagation(); selectReason(key, reason.id) }}
                                            >
                                                <span>{reason.icon}</span>
                                                <span>{reason.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            <div className="step-actions">
                <button className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={handleNext} disabled={!canProceed}>
                    Continue →
                </button>
            </div>
        </div>
    )
}

