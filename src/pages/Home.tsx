import { useState } from 'react'
import Hero from '../components/Hero'
import InputSection from '../components/InputSection'
import Dashboard from '../components/Dashboard'

export default function Home() {
  const [step, setStep] = useState<0 | 1 | 2>(0)
  const [formData, setFormData] = useState({ capital: '', industry: '', location: '' })

  const handleAnalyze = (data: any) => {
    setFormData(data)
    setStep(2)
  }

  return (
    <>
      {/* Jeju Background Image for Hero Area */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '800px',
        backgroundImage: 'url("https://images.unsplash.com/photo-1599388373809-5d2ea99dcc31?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -1,
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%)',
      }}></div>

      {step === 0 && (
        <>
          <Hero onStart={() => setStep(1)} />
          <div className="container">
            {/* Features Bottom Section */}
            <div style={{ marginTop: '80px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
              {[
                { title: '상권 분석', desc: '매출, 업종 분포, 상권 경쟁도 등 제주 상권의 매력도를 분석합니다.', icon: '🏪' },
                { title: '유동 인구 분석', desc: '시간대별, 지역별 유동 인구와 체류 시간을 분석합니다.', icon: '👥' },
                { title: '관광 수요 분석', desc: '관광객 통계, 소비 패턴, 시즌별 수요 변화를 분석합니다.', icon: '🧳' },
                { title: '창업 성공 예측', desc: '종합 데이터를 기반으로 창업 성공 가능성을 예측합니다.', icon: '📈' }
              ].map((feature, i) => (
                <div key={i} className="card-light" style={{ textAlign: 'center', padding: '32px 24px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '16px' }}>{feature.icon}</div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{feature.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.5 }}>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {step === 1 && (
        <div className="container" style={{ marginTop: '80px' }}>
          <InputSection onAnalyze={handleAnalyze} />
        </div>
      )}

      {step === 2 && (
        <div className="container" style={{ marginTop: '40px' }}>
          <Dashboard onReset={() => setStep(0)} data={formData} />
        </div>
      )}
    </>
  )
}
