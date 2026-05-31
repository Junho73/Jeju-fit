import { useState } from 'react';
import { Search, MapPin, Briefcase, Coins, Loader2 } from 'lucide-react';

export default function InputSection({ onAnalyze }: { onAnalyze: (data: any) => void }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ capital: '', industry: '', location: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.capital || !data.industry || !data.location) return;
    
    setLoading(true);
    // Simulate AI LSTM processing delay
    setTimeout(() => {
      setLoading(false);
      onAnalyze(data);
    }, 2000);
  };

  return (
    <div className="card-dark" style={{ maxWidth: '800px', margin: '0 auto', border: '1px solid var(--hairline-on-dark)' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-md)' }}>
          
          {/* Capital Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--muted)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Coins size={16} /> 초기 자본금
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="예: 2억"
                value={data.capital}
                onChange={(e) => setData({...data, capital: e.target.value})}
                style={{
                  width: '100%',
                  height: '48px',
                  backgroundColor: 'var(--canvas-dark)',
                  border: '1px solid var(--hairline-on-dark)',
                  borderRadius: 'var(--rounded-md)',
                  color: 'var(--on-dark)',
                  padding: '0 16px',
                  fontSize: '15px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--hairline-on-dark)'}
              />
            </div>
          </div>

          {/* Industry Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--muted)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Briefcase size={16} /> 원하는 업종
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="예: 카페"
                value={data.industry}
                onChange={(e) => setData({...data, industry: e.target.value})}
                style={{
                  width: '100%',
                  height: '48px',
                  backgroundColor: 'var(--canvas-dark)',
                  border: '1px solid var(--hairline-on-dark)',
                  borderRadius: 'var(--rounded-md)',
                  color: 'var(--on-dark)',
                  padding: '0 16px',
                  fontSize: '15px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--hairline-on-dark)'}
              />
            </div>
          </div>

          {/* Location Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--muted)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={16} /> 희망 지역
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="예: 애월읍"
                value={data.location}
                onChange={(e) => setData({...data, location: e.target.value})}
                style={{
                  width: '100%',
                  height: '48px',
                  backgroundColor: 'var(--canvas-dark)',
                  border: '1px solid var(--hairline-on-dark)',
                  borderRadius: 'var(--rounded-md)',
                  color: 'var(--on-dark)',
                  padding: '0 16px',
                  fontSize: '15px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--hairline-on-dark)'}
              />
            </div>
          </div>
          
        </div>

        <button 
          type="submit" 
          className="btn-primary" 
          style={{ height: '56px', fontSize: '16px', marginTop: 'var(--spacing-sm)', display: 'flex', gap: '8px' }}
          disabled={loading}
        >
          {loading ? (
            <><Loader2 size={20} className="animate-spin" /> AI 분석 중...</>
          ) : (
            <><Search size={20} /> AI 창업 생존 분석 시작하기</>
          )}
        </button>
      </form>
    </div>
  );
}
