export default function DummyPage({ title }: { title: string }) {
  return (
    <div className="container" style={{ paddingTop: '80px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '40px', fontWeight: 800, marginBottom: '24px' }}>{title}</h1>
      <p style={{ color: 'var(--muted)', fontSize: '18px' }}>
        이 페이지는 준비 중입니다. 백엔드 연동 및 디자인 확정 후 구현될 예정입니다.
      </p>
      <div style={{ marginTop: '40px', padding: '40px', backgroundColor: 'var(--surface-hover)', borderRadius: '12px', border: '1px dashed var(--border-strong)' }}>
        <p style={{ color: 'var(--muted-strong)', fontWeight: 600 }}>{title} 임시 콘텐츠 영역</p>
      </div>
    </div>
  )
}
