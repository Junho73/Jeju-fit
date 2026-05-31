import { Play } from 'lucide-react';

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="section container" style={{ padding: '80px 24px', display: 'flex', alignItems: 'center' }}>
      <div style={{ flex: 1, paddingRight: '40px' }}>
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '6px',
          backgroundColor: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(4px)',
          border: '1px solid var(--hairline)',
          padding: '6px 14px',
          borderRadius: 'var(--rounded-pill)',
          color: 'var(--ink)',
          fontSize: '13px',
          fontWeight: 600,
          marginBottom: '24px'
        }}>
          <span style={{ color: 'var(--trading-up)' }}>🌿</span>
          제주도 상권 데이터로 검증하는 창업 성공 가능성
        </div>
        
        <h1 style={{ 
          fontSize: '56px', 
          fontWeight: 800, 
          letterSpacing: '-1px', 
          lineHeight: 1.25,
          marginBottom: '24px',
          color: '#000'
        }}>
          제주에서 시작하는<br />
          성공 창업, <span style={{ color: 'var(--primary)' }}>데이터로<br />확실하게 분석하세요</span>
        </h1>
        
        <p style={{ 
          color: 'var(--muted-strong)', 
          fontSize: '18px',
          maxWidth: '500px',
          marginBottom: '40px',
          lineHeight: 1.6
        }}>
          제주도만의 상권·관광·인구·소비 데이터를 기반으로<br />
          창업 아이디어의 성공 가능성을 예측해드립니다.
        </p>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button onClick={onStart} className="btn-primary" style={{ height: '52px', padding: '0 32px', fontSize: '16px', borderRadius: '8px' }}>
            무료로 시작하기 <span style={{ marginLeft: '4px' }}>→</span>
          </button>
          <button className="btn-secondary" style={{ height: '52px', padding: '0 32px', fontSize: '16px', borderRadius: '8px', border: '1px solid var(--border-strong)', color: 'var(--ink)' }}>
            제주 상권 리포트 보기 <Play size={16} style={{ marginLeft: '6px' }} />
          </button>
        </div>
      </div>
      
      {/* Empty space for the right side where Dashboard image usually goes in mockup */}
      <div style={{ flex: 1 }}></div>
    </section>
  )
}
