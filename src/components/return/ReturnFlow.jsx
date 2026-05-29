import { useState } from 'react'
import OrderLookup from './OrderLookup'
import ItemSelector from './ItemSelector'
import PhotoVerification from './PhotoVerification'
import SmartResolution from './SmartResolution'
import Confirmation from './Confirmation'
import './ReturnFlow.css'

const STEPS = [
    { id: 'lookup', label: 'Find Order', icon: '🔍' },
    { id: 'select', label: 'Select Items', icon: '📦' },
    { id: 'photos', label: 'AI Verification', icon: '📸' },
    { id: 'resolution', label: 'Resolution', icon: '🔄' },
    { id: 'confirm', label: 'Confirmation', icon: '✅' },
]

export default function ReturnFlow({ onNavigate }) {
    const [currentStep, setCurrentStep] = useState(0)
    const [returnData, setReturnData] = useState({
        order: null,
        selectedItems: [],
        reasons: {},
        photos: {},
        aiResults: {},
        resolution: null,
        damageOrigin: null,
    })

    const updateData = (key, value) => {
        setReturnData(prev => ({ ...prev, [key]: value }))
    }

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1))
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0))

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return <OrderLookup returnData={returnData} updateData={updateData} onNext={nextStep} />
            case 1:
                return <ItemSelector returnData={returnData} updateData={updateData} onNext={nextStep} onBack={prevStep} />
            case 2:
                return <PhotoVerification returnData={returnData} updateData={updateData} onNext={nextStep} onBack={prevStep} />
            case 3:
                return <SmartResolution returnData={returnData} updateData={updateData} onNext={nextStep} onBack={prevStep} />
            case 4:
                return <Confirmation returnData={returnData} onNavigate={onNavigate} />
            default:
                return null
        }
    }

    return (
        <div className="return-flow">
            {/* Header */}
            <div className="return-header">
                <div className="container return-header-inner">
                    <div className="return-header-logo" onClick={() => onNavigate('#/')}>
                        <span>🍃</span>
                        <span className="logo-text">Open<span className="text-gradient">Leaf</span></span>
                    </div>
                    <h2 className="return-header-title">Return & Exchange</h2>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="return-progress">
                <div className="container">
                    <div className="steps-bar">
                        {STEPS.map((step, i) => (
                            <div key={step.id} className={`step ${i <= currentStep ? 'step-active' : ''} ${i < currentStep ? 'step-done' : ''}`}>
                                <div className="step-circle">
                                    {i < currentStep ? '✓' : step.icon}
                                </div>
                                <span className="step-label">{step.label}</span>
                                {i < STEPS.length - 1 && <div className="step-line"></div>}
                            </div>
                        ))}
                    </div>
                    <div className="progress-bar" style={{ marginTop: 'var(--space-4)' }}>
                        <div className="progress-bar-fill" style={{ width: `${((currentStep) / (STEPS.length - 1)) * 100}%` }}></div>
                    </div>
                </div>
            </div>

            {/* Step Content */}
            <div className="return-content">
                <div className="container">
                    <div className="step-content animate-fade-in-up" key={currentStep}>
                        {renderStep()}
                    </div>
                </div>
            </div>
        </div>
    )
}
