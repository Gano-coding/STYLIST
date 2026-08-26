import { Routes, Route } from 'react-router-dom'
import RisoGrainOverlay from './components/RisoGrainOverlay'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import Huangli from './pages/Huangli'
import Shop from './pages/Shop'
import Lookbook from './pages/Lookbook'
import XhsStudio from './pages/XhsStudio'
import Privacy from './pages/Privacy'

function App() {
  return (
    <>
      <div className="riso-grain-overlay" aria-hidden="true" />
      <RisoGrainOverlay />
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
          <Route path="/huangli" element={<Huangli />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/xhs" element={<XhsStudio />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
