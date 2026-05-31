import { ArrowUpRight, TrendingUp, Users, Store, Map } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { name: '2024.1Q', roi: 4 },
  { name: '2024.2Q', roi: 5.5 },
  { name: '2024.3Q', roi: 5.0 },
  { name: '2024.4Q', roi: 7.2 },
  { name: '2025.1Q', roi: 8.5 },
  { name: '2025.2Q', roi: 10.1 },
  { name: '2025.3Q', roi: 12.0 },
];

export default function Dashboard({ onReset, data }: { onReset: () => void, data: any }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
      {/* Header Area */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <button 
            onClick={onReset} 
            style={{ background: 'none', color: 'var(--muted)', fontSize: '14px', marginBottom: '16px', padding: 0 }}
          >
            ← 새로운 조건 검색
          </button>
          <h2 style={{ fontSize: '32px', marginBottom: '8px' }}>
            <span style={{ color: 'var(--primary)' }}>{data.location}</span>에서 <span style={{ color: 'var(--primary)' }}>{data.industry}</span> 창업 시 생존 리포트
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '16px' }}>
            입력하신 자본금 {data.capital}을 기준으로 LSTM 모델이 예측한 결과입니다.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 'var(--spacing-lg)' }}>
        
        {/* Main Content: Map & Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Map Placeholder */}
          <div className="card-dark" style={{ height: '400px', padding: 0, overflow: 'hidden', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 10, background: 'var(--surface-elevated-dark)', padding: '8px 16px', borderRadius: 'var(--rounded-md)' }}>
              <span style={{ color: 'var(--on-dark)', fontWeight: 600 }}>Web-GIS 상권 지도 (Placeholder)</span>
            </div>
            {/* Fake Map Background */}
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, #181a20, #2b3139)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Map size={48} color="var(--muted-strong)" opacity={0.5} />
            </div>
          </div>

          {/* Trend Chart */}
          <div className="card-dark" style={{ height: '300px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: 'var(--spacing-md)' }}>3년 뒤 예상 수익률(ROI) 트렌드</h3>
            <div style={{ height: '220px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--hairline-on-dark)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--surface-elevated-dark)', border: 'none', borderRadius: 'var(--rounded-md)', color: 'var(--on-dark)' }}
                    itemStyle={{ color: 'var(--trading-up)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}
                  />
                  <Line type="monotone" dataKey="roi" stroke="var(--trading-up)" strokeWidth={3} dot={{ r: 4, fill: 'var(--surface-elevated-dark)', stroke: 'var(--trading-up)', strokeWidth: 2 }} activeDot={{ r: 6, fill: 'var(--trading-up)' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar: Metrics & GPT Report */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          
          {/* Main KPI Card */}
          <div className="card-dark" style={{ border: '1px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', backgroundColor: 'var(--primary)' }}></div>
            <div style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '8px' }}>예상 최고 ROI (3년차)</div>
            <div className="number-font" style={{ fontSize: '48px', fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>
              12.0<span style={{ fontSize: '24px' }}>%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--trading-up)', marginTop: '8px', fontSize: '14px', fontWeight: 500 }}>
              <TrendingUp size={16} /> 제주 전체 상위 15% 수준
            </div>
          </div>

          {/* Sub KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
            <div className="card-dark" style={{ padding: 'var(--spacing-md)' }}>
              <Users size={20} color="var(--muted-strong)" style={{ marginBottom: '8px' }} />
              <div style={{ color: 'var(--muted)', fontSize: '12px' }}>일 평균 유동인구</div>
              <div className="number-font" style={{ fontSize: '20px', fontWeight: 600, color: 'var(--on-dark)', marginTop: '4px' }}>14,230<span style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 400 }}>명</span></div>
            </div>
            <div className="card-dark" style={{ padding: 'var(--spacing-md)' }}>
              <Store size={20} color="var(--muted-strong)" style={{ marginBottom: '8px' }} />
              <div style={{ color: 'var(--muted)', fontSize: '12px' }}>주변 동일 업종</div>
              <div className="number-font" style={{ fontSize: '20px', fontWeight: 600, color: 'var(--on-dark)', marginTop: '4px' }}>24<span style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 400 }}>곳</span></div>
            </div>
          </div>

          {/* GPT Report Area */}
          <div className="card-dark" style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--spacing-md)' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: 'var(--surface-elevated-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ✨
              </div>
              AI 종합 컨설팅 리포트
            </h3>
            <div style={{ 
              color: 'var(--body)', 
              fontSize: '14px', 
              lineHeight: 1.7, 
              backgroundColor: 'var(--surface-elevated-dark)', 
              padding: '16px', 
              borderRadius: 'var(--rounded-lg)',
              border: '1px solid var(--hairline-on-dark)'
            }}>
              <p style={{ marginBottom: '12px' }}>
                해당 상권({data.location})은 관광객 비중이 높아 초기 권리금 회수율이 우수한 편입니다. 특히 {data.industry} 업종은 오후 시간대(14:00~18:00) 유동 인구의 구매 전환율이 타 지역 대비 22% 높습니다.
              </p>
              <p>
                입력하신 자본금 {data.capital} 내에서 15평형 매장 임대가 가능하나, 주변 경쟁 강도가 '높음'이므로 차별화된 마케팅 전략이 요구됩니다. 3년 내 폐업 확률은 18%로 제주도 평균(35%) 대비 매우 안정적입니다.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
