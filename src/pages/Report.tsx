import { useEffect, useState } from 'react';
import axios from 'axios';
import { Newspaper, ExternalLink, Loader2 } from 'lucide-react';

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  contentSnippet: string;
  source: string;
}

export default function Report() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/news');
        setNews(response.data);
      } catch (error) {
        console.error('Failed to fetch news:', error);
        // Fallback dummy data if backend is not running
        setNews([
          { title: '[임시] 서버 연결 오류', link: '#', pubDate: new Date().toISOString(), contentSnippet: '백엔드 서버(localhost:3000)가 실행 중인지 확인해주세요.', source: 'System' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Newspaper color="var(--primary)" /> 제주 상권 리포트 및 경제 뉴스
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '16px' }}>
          제주 지역 언론사(제주뉴스, 제주일보, 제주의 소리 등)의 최신 경제·상권 뉴스를 실시간으로 모아 보여드립니다.
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--muted)' }}>
          <Loader2 size={48} className="animate-spin" style={{ marginBottom: '16px', color: 'var(--primary)' }} />
          <p>실시간 제주 지역 뉴스를 불러오는 중입니다...</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {news.map((item, idx) => (
            <a key={idx} href={item.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card-light" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.08)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 40px -10px rgba(0,0,0,0.08)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 700 }}>
                    {item.source}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                    {new Date(item.pubDate).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '12px', lineHeight: 1.4, color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                
                <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6, flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  {item.contentSnippet.replace(/<[^>]*>?/gm, '')}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary)', fontSize: '14px', fontWeight: 600, marginTop: '16px' }}>
                  원문 보기 <ExternalLink size={14} />
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
