import { TrendingUp, Users, Store, Map, Home, BarChart2, Clock, FileText, Star, Settings } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ onReset, data }: { onReset: () => void, data: any }) {
  const result = data.analysisResult || {
    success_rate: 0,
    kpi: { attractiveness: 0, floating_pop: 0, tourist_demand: 0, competition: 0 },
    report: '분석 결과가 없습니다.'
  };

  const mockChartData = [
    { name: '1월', roi: Math.max(0, result.success_rate - 20) },
    { name: '2월', roi: Math.max(0, result.success_rate - 15) },
    { name: '3월', roi: Math.max(0, result.success_rate - 5) },
    { name: '4월', roi: Math.max(0, result.success_rate - 10) },
    { name: '5월', roi: Math.max(0, result.success_rate - 2) },
    { name: '6월', roi: result.success_rate },
  ];
  const sidebarIcons = [
    { icon: <Home size={20} />, active: true },
    { icon: <BarChart2 size={20} />, active: false },
    { icon: <Clock size={20} />, active: false },
    { icon: <FileText size={20} />, active: false },
    { icon: <Star size={20} />, active: false },
    { icon: <Settings size={20} />, active: false },
  ];

  return (
    <div className="card-light" style={{ position: 'relative', zIndex: 10, width: '100%', display: 'flex', padding: 0, overflow: 'hidden' }}>
      
      {/* Inner Sidebar */}
      <div style={{ width: '80px', borderRight: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 0', gap: '24px', backgroundColor: '#fafafa' }}>
        {sidebarIcons.map((item, idx) => (
          <button key={idx} style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: item.active ? 'var(--primary)' : 'transparent',
            color: item.active ? 'white' : 'var(--muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}>
            {item.icon}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px', color: 'var(--muted-strong)' }}>
              종합 성공 가능성
            </h2>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
              <div className="number-font" style={{ fontSize: '48px', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>
                {result.success_rate}<span style={{ fontSize: '20px', fontWeight: 600, color: 'var(--muted)' }}>/100</span>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '8px' }}>
                <span style={{ color: 'var(--muted)', fontSize: '14px', fontWeight: 500 }}>상위 28%</span>
                <span style={{ color: 'var(--trading-up)', fontSize: '14px', fontWeight: 600 }}>↗ 상승 추세</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <button onClick={onReset} style={{ background: 'var(--surface-hover)', padding: '8px 16px', borderRadius: '8px', color: 'var(--muted-strong)', fontSize: '14px', fontWeight: 600, border: '1px solid var(--hairline)' }}>
              <MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} /> {data.location} {data.industry} ▾
            </button>
            <div style={{ width: '120px', height: '120px', position: 'relative', marginTop: '16px', marginLeft: 'auto' }}>
              {/* Circular Progress Placeholder */}
              <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="50" cy="50" r="40" stroke="var(--hairline)" strokeWidth="12" fill="none" />
                <circle cx="50" cy="50" r="40" stroke="var(--primary)" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset="45" strokeLinecap="round" />
              </svg>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span className="number-font" style={{ fontSize: '24px', fontWeight: 800 }}>{result.success_rate}%</span>
                <span style={{ fontSize: '10px', color: 'var(--muted)', fontWeight: 600 }}>성공 가능성</span>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: '상권 매력도', val: result.kpi.attractiveness, trend: 'var(--trading-up)' },
            { label: '유동 인구', val: result.kpi.floating_pop, trend: 'var(--primary)' },
            { label: '관광 수요', val: result.kpi.tourist_demand, trend: '#a855f7' },
            { label: '경쟁 강도 (낮을수록 치열)', val: result.kpi.competition, trend: '#f59e0b' }
          ].map((kpi, i) => (
            <div key={i} style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--hairline)', background: 'var(--surface)' }}>
              <div style={{ color: 'var(--muted-strong)', fontSize: '13px', fontWeight: 600 }}>{kpi.label}</div>
              <div className="number-font" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--ink)', lineHeight: 1, marginTop: '8px' }}>
                {kpi.val}<span style={{ fontSize: '14px', color: 'var(--muted)' }}>/100</span>
              </div>
              <div style={{ marginTop: '12px', height: '4px', width: '100%', background: 'var(--hairline)', borderRadius: '2px', overflow: 'hidden' }}>
                 <div style={{ height: '100%', width: `${kpi.val}%`, background: kpi.trend, borderRadius: '2px' }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Trend Chart */}
        <div style={{ border: '1px solid var(--hairline)', borderRadius: '12px', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700 }}>{data.location} 상권 트렌드</h3>
            <span style={{ color: 'var(--muted)', fontSize: '13px', fontWeight: 500, border: '1px solid var(--hairline)', padding: '4px 12px', borderRadius: '6px' }}>최근 6개월 ▾</span>
          </div>
          <div style={{ height: '200px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--hairline)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border-strong)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--primary)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}
                />
                <Line type="monotone" dataKey="roi" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4, fill: '#fff', stroke: 'var(--primary)', strokeWidth: 2 }} activeDot={{ r: 6, fill: 'var(--primary)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GPT Report Area */}
        <div style={{ 
          color: 'var(--body)', 
          fontSize: '15px', 
          lineHeight: 1.6, 
          backgroundColor: '#f8fafc', 
          padding: '24px', 
          borderRadius: '12px',
        }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--primary)' }}>
            <span>✨</span> AI 분석 리포트
          </h3>
          <div style={{ whiteSpace: 'pre-wrap' }}>
            {result.report}
          </div>
        </div>

      </div>
    </div>
  )
}

function MapPin(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
}
