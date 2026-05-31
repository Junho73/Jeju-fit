import { MapPin, Target, BarChart2 } from 'lucide-react';

export default function Header() {
  return (
    <header style={{
      height: '64px',
      backgroundColor: 'var(--canvas-dark)',
      borderBottom: '1px solid var(--hairline-on-dark)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 var(--spacing-lg)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', color: 'var(--primary)', fontWeight: 700, fontSize: '20px' }}>
          <MapPin size={24} />
          <span>Jeju-fit</span>
        </div>
        
        <nav style={{ marginLeft: 'var(--spacing-xl)', display: 'flex', gap: 'var(--spacing-lg)' }}>
          <a href="#" style={{ color: 'var(--on-dark)', textDecoration: 'none', fontWeight: 500 }}>서비스 소개</a>
          <a href="#" style={{ color: 'var(--muted)', textDecoration: 'none', fontWeight: 500 }}>분석 항목</a>
          <a href="#" style={{ color: 'var(--muted)', textDecoration: 'none', fontWeight: 500 }}>제주 상권 리포트</a>
          <a href="#" style={{ color: 'var(--muted)', textDecoration: 'none', fontWeight: 500 }}>성공 사례</a>
        </nav>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
        <button style={{ background: 'none', color: 'var(--on-dark)', fontSize: '14px', fontWeight: 500, border: 'none', cursor: 'pointer' }}>로그인</button>
        <button className="btn-primary" style={{ height: '32px', padding: '0 16px' }}>무료로 시작하기</button>
      </div>
    </header>
  )
}
