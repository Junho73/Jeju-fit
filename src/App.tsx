import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Report from './pages/Report'
import DummyPage from './pages/DummyPage'
import Login from './pages/Login'

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <Header />
        <main style={{ flex: 1, paddingBottom: 'var(--spacing-section)', paddingTop: '72px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<DummyPage title="서비스 소개" />} />
            <Route path="/analysis" element={<DummyPage title="분석 항목" />} />
            <Route path="/report" element={<Report />} />
            <Route path="/cases" element={<DummyPage title="성공 사례" />} />
            <Route path="/insights" element={<DummyPage title="데이터 인사이트" />} />
            <Route path="/pricing" element={<DummyPage title="요금제" />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
