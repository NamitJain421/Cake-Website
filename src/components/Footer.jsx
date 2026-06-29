import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="relative bg-[#1e140d] text-[#d6cdbd] pt-16 pb-10 px-8 text-center overflow-hidden">

      {/* Dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(238,187,153,0.09) 1.2px, transparent 1.2px)', backgroundSize: '24px 24px' }}
        aria-hidden="true"
      />

      {/* Top accent glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(158,112,91,0.55), transparent)' }}
        aria-hidden="true"
      />

      {/* Ambient top glow */}
      <div
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-[500px] h-32 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(158,112,91,0.14) 0%, transparent 70%)', filter: 'blur(24px)' }}
        aria-hidden="true"
      />

      {/* Decorative rings */}
      <div className="absolute w-72 h-72 rounded-full border border-white/[0.03] -bottom-24 -left-20" aria-hidden="true" />
      <div className="absolute w-44 h-44 rounded-full border border-white/[0.03] -top-12 right-10"   aria-hidden="true" />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-[#2e2018] border border-[#5c4435] flex items-center justify-center text-xl mb-5 shadow-lg">
          🧁
        </div>

        <h3 className="text-2xl font-serif font-semibold text-white mb-4">Leena Eggless Creations</h3>

        <p className="text-sm mb-8 text-[#a08878] leading-relaxed max-w-md">
          Handcrafted, 100% eggless cakes made with pure ingredients, love, and passion in a cozy home kitchen.
        </p>

        <div className="flex gap-6 mb-8">
          <Link to="/"        className="text-sm font-medium hover:text-white transition-colors">Home</Link>
          <Link to="/gallery" className="text-sm font-medium hover:text-white transition-colors">Gallery</Link>
          <Link to="/about"   className="text-sm font-medium hover:text-white transition-colors">About</Link>
          <Link to="/reviews" className="text-sm font-medium hover:text-white transition-colors">Reviews</Link>
          <Link to="/order"   className="text-sm font-medium hover:text-[#eebb99] transition-colors">Order Now</Link>
        </div>

        <div
          className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(92,68,53,0.6), transparent)' }}
        />

        <div className="text-xs text-[#6e5d50]">
          &copy; {new Date().getFullYear()} Leena Eggless Creations. All rights reserved.
        </div>
      </div>

    </footer>
  )
}

export default Footer
