import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Order from './pages/Order'
import Reviews from './pages/Reviews'

function App() {
  return (
    <BrowserRouter>
      {/* Global animated warm blobs — visible through the glass navbar and body bg */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        <div
          className="bg-blob-a absolute rounded-full"
          style={{
            width: '75vw', height: '75vw',
            top: '-30vh', left: '-25vw',
            background: 'radial-gradient(circle at center, rgba(238,187,153,0.32) 0%, rgba(238,187,153,0.10) 45%, transparent 70%)',
          }}
        />
        <div
          className="bg-blob-b absolute rounded-full"
          style={{
            width: '65vw', height: '65vw',
            top: '30vh', right: '-25vw',
            background: 'radial-gradient(circle at center, rgba(210,155,120,0.24) 0%, rgba(210,155,120,0.07) 45%, transparent 70%)',
          }}
        />
        <div
          className="bg-blob-c absolute rounded-full"
          style={{
            width: '60vw', height: '60vw',
            bottom: '-20vh', left: '15vw',
            background: 'radial-gradient(circle at center, rgba(245,210,185,0.26) 0%, rgba(245,210,185,0.08) 45%, transparent 70%)',
          }}
        />
      </div>

      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about"   element={<About />} />
        <Route path="/order"   element={<Order />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
