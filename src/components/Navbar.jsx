import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  
  const linkClass = (path) => 
    `text-sm font-medium tracking-wide transition-colors hover:text-[#9e705b] ${location.pathname === path ? 'text-[#9e705b]' : 'text-[#4a3f35]'}`

  return (
    <nav className="sticky top-0 z-50 glass-panel px-8 py-5 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 rounded-full bg-[#fdf5f2] border border-[#e5dcd6] flex items-center justify-center text-xl shadow-sm group-hover:scale-105 transition-transform">
          🧁
        </div>
        <span className="text-xl font-bold tracking-tight text-[#3b2d24] font-serif group-hover:text-[#9e705b] transition-colors">
          Leena Eggless Creations
        </span>
      </Link>
      <div className="flex gap-8 items-center">
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/gallery" className={linkClass("/gallery")}>Gallery</Link>
        <Link to="/about" className={linkClass("/about")}>About</Link>
        <Link to="/reviews" className={linkClass("/reviews")}>Reviews</Link>
        <Link to="/order" className="text-sm font-semibold tracking-wide px-6 py-2.5 rounded-full bg-[#4a3f35] text-white hover:bg-[#3b2d24] hover:shadow-lg transition-all transform hover:-translate-y-0.5">
          Order Now
        </Link>
      </div>
    </nav>
  )
}

export default Navbar