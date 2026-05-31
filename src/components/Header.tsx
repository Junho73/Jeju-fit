import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header() {
  const navItems = [
    { label: '서비스 소개', path: '/about' },
    { label: '분석 항목', path: '/analysis' },
    { label: '제주 상권 리포트', path: '/report' },
    { label: '성공 사례', path: '/cases' },
    { label: '데이터 인사이트', path: '/insights' },
    { label: '요금제', path: '/pricing' }
  ];

  return (
    <header style={{
      height: '72px',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--hairline)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 var(--spacing-lg)',
      position: 'fixed',
      width: '100%',
      top: 0,
      zIndex: 50
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', width: '100%', padding: 0 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 700, fontSize: '22px', flexShrink: 0, textDecoration: 'none' }}>
          <MapPin size={26} strokeWidth={2.5} />
          <span>Jeju-Fit</span>
        </Link>
        
        {/* Navigation */}
        <nav style={{ marginLeft: '48px', display: 'flex', gap: '32px' }}>
          {navItems.map(item => (
            <Link key={item.label} to={item.path} style={{ 
              color: 'var(--ink)', 
              textDecoration: 'none', 
              fontWeight: 600,
              fontSize: '15px',
              transition: 'color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--ink)'}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/login" style={{ 
            color: 'var(--ink)', 
            fontSize: '15px', 
            fontWeight: 600, 
            textDecoration: 'none'
          }}>
            로그인
          </Link>
          <Link to="/login" className="btn-primary" style={{ height: '40px', padding: '0 20px', borderRadius: '8px', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            무료로 시작하기
          </Link>
        </div>
      </div>
    </header>
  )
}
