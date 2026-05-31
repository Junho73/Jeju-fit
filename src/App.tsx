import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import InputSection from './components/InputSection'
import Dashboard from './components/Dashboard'

function App() {
  const [step, setStep] = useState<1 | 2>(1)
  const [formData, setFormData] = useState({ capital: '', industry: '', location: '' })

  const handleAnalyze = (data: any) => {
    setFormData(data)
    setStep(2)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, paddingBottom: 'var(--spacing-section)' }}>
        {step === 1 ? (
          <>
            <Hero />
            <div className="container">
              <InputSection onAnalyze={handleAnalyze} />
            </div>
          </>
        ) : (
          <div className="container" style={{ marginTop: 'var(--spacing-xxl)' }}>
            <Dashboard onReset={() => setStep(1)} data={formData} />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
