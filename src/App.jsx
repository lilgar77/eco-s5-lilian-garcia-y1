import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import ToolComparison from './pages/ToolComparison'
import WebsiteCarbonCalculator from './pages/WebsiteCarbonCalculator'
import RGESN from './pages/RGESN'
import WaveAudit from './pages/WaveAudit'
import RGAAAudit from './pages/RGAAAudit'
import Conclusion from './pages/Conclusion'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main id="contenu" role="main" className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/comparaison-outils" element={<ToolComparison />} />
            <Route path="/website-carbon-calculator" element={<WebsiteCarbonCalculator />} />
            <Route path="/rgesn" element={<RGESN />} />
            <Route path="/wave-audit" element={<WaveAudit />} />
            <Route path="/rgaa-audit" element={<RGAAAudit />} />
            <Route path="/conclusion" element={<Conclusion />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

