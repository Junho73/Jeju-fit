import { useState } from 'react';
import { Search, MapPin, Briefcase, Coins, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function InputSection({ onAnalyze }: { onAnalyze: (data: any) => void }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ capital: '', industryCategory: '', industrySub: '', location: '' });

  const capitalOptions = ['5천만원 미만', '5천만원 ~ 1억원', '1억원 ~ 1억 5천만원', '1억 5천만원 이상'];
  const locations = ['제주시 (도심)', '서귀포시 (도심)', '노형/연동 (신시가지)', '애월/한림 (서부)', '구좌/성산 (동부)', '중문/안덕 (남부)'];
  
  const industryMap: Record<string, string[]> = {
    '음식점': ['한식', '중식', '일식', '양식', '분식', '기타 음식점'],
    '카페/디저트': ['일반 카페', '무인 카페', '베이커리 카페', '디저트 전문점'],
    '소매업': ['편의점', '의류점', '기념품샵', '기타 소매업'],
    '서비스업': ['미용실', '세탁소', 'PC방', '기타 서비스업']
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalIndustry = `${formData.industryCategory} - ${formData.industrySub}`;
    if (!formData.capital || !formData.industryCategory || !formData.industrySub || !formData.location) return;
    
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:3000/api/analyze', {
        capital: formData.capital,
        industry: finalIndustry,
        location: formData.location
      });
      onAnalyze({
        capital: formData.capital,
        industry: finalIndustry,
        location: formData.location,
        analysisResult: response.data
      });
    } catch (error) {
      console.error('분석 요청 실패:', error);
      alert('분석을 수행하는 도중 오류가 발생했습니다. 백엔드 서버가 켜져 있는지 확인해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-light" style={{ width: '100%', padding: '40px', position: 'relative', zIndex: 10 }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', textAlign: 'center' }}>AI 창업 생존 분석 시작하기</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Capital Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ color: 'var(--muted-strong)', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Coins size={16} /> 초기 자본금
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {capitalOptions.map(cap => (
              <label key={cap} style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', 
                border: formData.capital === cap ? '1px solid var(--primary)' : '1px solid var(--border-strong)', 
                borderRadius: '8px', cursor: 'pointer', backgroundColor: formData.capital === cap ? '#eff6ff' : 'var(--canvas)',
                transition: 'all 0.2s', fontSize: '14px', fontWeight: formData.capital === cap ? 600 : 400
              }}>
                <input 
                  type="radio" 
                  name="capital" 
                  value={cap} 
                  checked={formData.capital === cap}
                  onChange={(e) => setFormData({...formData, capital: e.target.value})}
                  style={{ accentColor: 'var(--primary)' }}
                />
                {cap}
              </label>
            ))}
          </div>
        </div>

        {/* Industry Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ color: 'var(--muted-strong)', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Briefcase size={16} /> 원하는 업종
          </label>
          <div style={{ display: 'flex', gap: '12px' }}>
            <select 
              value={formData.industryCategory}
              onChange={(e) => setFormData({...formData, industryCategory: e.target.value, industrySub: ''})}
              style={{
                flex: 1, height: '48px', backgroundColor: 'var(--canvas)', border: '1px solid var(--border-strong)',
                borderRadius: '8px', color: 'var(--ink)', padding: '0 16px', fontSize: '15px', outline: 'none'
              }}
            >
              <option value="" disabled>대분류 선택</option>
              {Object.keys(industryMap).map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            
            <select 
              value={formData.industrySub}
              onChange={(e) => setFormData({...formData, industrySub: e.target.value})}
              style={{
                flex: 1, height: '48px', backgroundColor: 'var(--canvas)', border: '1px solid var(--border-strong)',
                borderRadius: '8px', color: 'var(--ink)', padding: '0 16px', fontSize: '15px', outline: 'none'
              }}
              disabled={!formData.industryCategory}
            >
              <option value="" disabled>소분류 선택</option>
              {formData.industryCategory && industryMap[formData.industryCategory].map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Location Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ color: 'var(--muted-strong)', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={16} /> 희망 지역
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {locations.map(loc => (
               <label key={loc} style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', 
                border: formData.location === loc ? '1px solid var(--primary)' : '1px solid var(--border-strong)', 
                borderRadius: '8px', cursor: 'pointer', backgroundColor: formData.location === loc ? '#eff6ff' : 'var(--canvas)',
                transition: 'all 0.2s', fontSize: '14px', fontWeight: formData.location === loc ? 600 : 400
              }}>
                <input 
                  type="radio" 
                  name="location" 
                  value={loc} 
                  checked={formData.location === loc}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  style={{ accentColor: 'var(--primary)', display: 'none' }}
                />
                <span style={{ margin: '0 auto' }}>{loc}</span>
              </label>
            ))}
          </div>
        </div>

        <button 
          type="submit" 
          className="btn-primary" 
          style={{ height: '52px', fontSize: '16px', marginTop: '12px', display: 'flex', gap: '8px', width: '100%', borderRadius: '8px' }}
          disabled={loading || !formData.capital || !formData.industryCategory || !formData.industrySub || !formData.location}
        >
          {loading ? (
            <><Loader2 size={20} className="animate-spin" /> 데이터 수집 및 분석 중...</>
          ) : (
            <><Search size={20} /> AI 분석 결과 보기</>
          )}
        </button>
      </form>
    </div>
  );
}
