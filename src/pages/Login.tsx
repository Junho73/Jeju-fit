import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { MapPin, Loader2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('회원가입 성공! 이메일 인증을 확인해주세요.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        alert('로그인 성공!');
        navigate('/');
      }
    } catch (error: any) {
      alert(error.message || '오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '100px', display: 'flex', justifyContent: 'center' }}>
      <div className="card-light" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', color: 'var(--primary)' }}>
          <MapPin size={48} />
        </div>
        <h2 style={{ textAlign: 'center', fontSize: '24px', fontWeight: 700, marginBottom: '32px' }}>
          {isSignUp ? 'Jeju-Fit 시작하기' : 'Jeju-Fit 로그인'}
        </h2>
        
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>이메일</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일을 입력하세요"
              style={{ width: '100%', height: '48px', padding: '0 16px', borderRadius: '8px', border: '1px solid var(--border-strong)', fontSize: '15px' }}
              required 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>비밀번호</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              style={{ width: '100%', height: '48px', padding: '0 16px', borderRadius: '8px', border: '1px solid var(--border-strong)', fontSize: '15px' }}
              required 
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', height: '48px', marginTop: '16px' }} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : (isSignUp ? '회원가입' : '로그인')}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px' }}>
          <span style={{ color: 'var(--muted)' }}>
            {isSignUp ? '이미 계정이 있으신가요? ' : '아직 계정이 없으신가요? '}
          </span>
          <button onClick={() => setIsSignUp(!isSignUp)} style={{ color: 'var(--primary)', fontWeight: 600, background: 'none' }}>
            {isSignUp ? '로그인' : '회원가입'}
          </button>
        </div>
      </div>
    </div>
  )
}
