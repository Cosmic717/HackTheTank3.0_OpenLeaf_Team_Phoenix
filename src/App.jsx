import { useState, useEffect } from 'react'
import LandingPage from './components/landing/LandingPage'
import ReturnFlow from './components/return/ReturnFlow'
import Dashboard from './components/dashboard/Dashboard'

function App() {
    const [route, setRoute] = useState(window.location.hash || '#/')

    useEffect(() => {
        const handleHash = () => setRoute(window.location.hash || '#/')
        window.addEventListener('hashchange', handleHash)
        return () => window.removeEventListener('hashchange', handleHash)
    }, [])

    const navigate = (hash) => {
        window.location.hash = hash
    }

    const renderPage = () => {
        switch (route) {
            case '#/return':
                return <ReturnFlow onNavigate={navigate} />
            case '#/dashboard':
                return <Dashboard onNavigate={navigate} />
            default:
                return <LandingPage onNavigate={navigate} />
        }
    }

    return (
        <div className="app">
            {renderPage()}
        </div>
    )
}

export default App
