export default function Hero() {
  return (
    <section className="section" style={{ textAlign: 'center', padding: '120px 24px 60px' }}>
      <div style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '8px',
        backgroundColor: 'var(--surface-elevated-dark)',
        padding: '6px 12px',
        borderRadius: 'var(--rounded-pill)',
        color: 'var(--trading-up)',
        fontSize: '12px',
        fontWeight: 600,
        marginBottom: 'var(--spacing-lg)'
      }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--trading-up)' }}></span>
        제주도 상권 데이터로 검증하는 창업 성공 가능성
      </div>
      
      <h1 style={{ 
        fontSize: '48px', 
        fontWeight: 700, 
        letterSpacing: '-0.5px', 
        lineHeight: 1.2,
        marginBottom: 'var(--spacing-md)'
      }}>
        제주에서 시작하는 성공 창업,<br />
        <span style={{ color: 'var(--primary)' }}>데이터로 확실하게 예측하세요</span>
      </h1>
      
      <p style={{ 
        color: 'var(--muted)', 
        fontSize: '16px',
        maxWidth: '600px',
        margin: '0 auto var(--spacing-xl)',
        lineHeight: 1.6
      }}>
        제주도만의 상권·관광·인구·소비 데이터를 기반으로<br />
        초기 자본과 업종에 최적화된 창업 아이디어의 성공 가능성을 예측해드립니다.
      </p>
    </section>
  )
}
