import { Link } from 'react-router-dom'

const popularCakes = [
  { id: 1, name: "Classic Vanilla Dream",    flavor: "Whipped Cream & Strawberries", image: "/All Cakes/Custom Theme Cakes/517194836_740359935596008_7871129932265606866_n.jpg", theme: "Signature" },
  { id: 2, name: "Decadent Chocolate Fudge", flavor: "Rich Dark Ganache",             image: "/All Cakes/Custom Theme Cakes/519397583_746143805017621_9168038023185003010_n.jpg", theme: "Bestseller" },
  { id: 3, name: "Elegant Wedding Craze",    flavor: "Floral Vanilla Bean",           image: "/All Cakes/Custom Theme Cakes/533248051_770195139279154_1164272275847266979_n.jpg", theme: "Premium" },
]

function Home() {
  return (
    <div>

      {/* ── Hero ── */}
      <section className="relative min-h-[85vh] flex items-center pt-10">
        <div className="absolute inset-0 z-0 bg-[#3b2d24]">
          <img
            src="/All Cakes/Custom Theme Cakes/490565403_674309692201033_1054571203675861424_n.jpg"
            alt="Elegant Cake"
            className="w-full h-full object-cover object-center opacity-60"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-8 w-full flex">
          <div className="max-w-xl text-left">
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#f2e9e1] text-[#8c6b5d] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm border border-[#e8ded5]">
              100% Eggless · Homemade
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold font-serif text-white leading-tight mb-6 drop-shadow-lg">
              Artisan cakes,<br />baked with <span className="text-[#eebb99] italic">passion.</span>
            </h1>
            <p className="text-lg lg:text-xl text-[#d4bfb0] mb-10 leading-relaxed font-light">
              Experience the joy of pure, eggless baking. Custom creations for your special moments, crafted in our cozy home kitchen.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/order"
                className="btn-shimmer px-8 py-3.5 bg-[#4a3f35] text-white rounded-full font-medium hover:bg-[#3b2d24] transition-all transform hover:-translate-y-0.5 shadow-lg"
              >
                Start an Order
              </Link>
              <Link
                to="/gallery"
                className="px-8 py-3.5 bg-white/90 backdrop-blur-sm text-[#4a3f35] border border-white/50 rounded-full font-medium hover:bg-white transition-all hover:shadow-md"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-24 px-8 section-textured">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#3b2d24] mb-4">The Leena Difference</h2>
            <span className="accent-bar" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: '🌿', title: 'Always Eggless', desc: 'No eggs, no compromise. Pure vegetarian bliss that everyone at the party can enjoy without a second thought.' },
              { icon: '✨', title: 'Bespoke Designs', desc: 'From minimal elegance to extravagant themes, every cake is custom-designed for your unique celebration.' },
              { icon: '🏡', title: 'Home Baked',     desc: 'No commercial factories here. Small-batch, homemade goodness where quality and hygiene come first.' }
            ].map((item, i) => (
              <div key={i} className="feature-card group p-8 rounded-2xl bg-white border border-[#f0e6dd] shadow-sm">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#fff] to-[#fdf5f2] flex items-center justify-center text-2xl shadow border border-[#f0e6dd] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-[#3b2d24] mb-3">{item.title}</h3>
                <p className="text-[#6e5d50] leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Creations ── */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-[#3b2d24] mb-3">Featured Creations</h2>
              <span className="accent-bar" style={{ margin: 0 }} />
              <p className="text-[#6e5d50] max-w-md font-light mt-4">Taste the magic of our most loved recipes, beautifully decorated for any occasion.</p>
            </div>
            <Link to="/gallery" className="hidden sm:inline-block text-[#9e705b] font-medium border-b border-[#9e705b] pb-1 hover:text-[#7d5644] transition-colors">
              Explore All Cakes &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularCakes.map(cake => (
              <div key={cake.id} className="cake-card group rounded-2xl overflow-hidden bg-white border border-[#f0e6dd] shadow-sm">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src={cake.image} alt={cake.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 relative">
                  <div className="absolute -top-4 right-6 bg-[#f2e9e1] text-[#8c6b5d] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm border border-[#ead8cc]">
                    {cake.theme}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#3b2d24] mb-2">{cake.name}</h3>
                  <p className="text-[#9e705b] text-sm font-medium tracking-wide mb-4">{cake.flavor}</p>
                  <p className="text-[#6e5d50] text-sm font-light">A crowd favorite that beautifully balances rich flavors with an elegant aesthetic.</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link to="/gallery" className="inline-block px-8 py-3 bg-white text-[#4a3f35] border border-[#d6cdbd] rounded-full font-medium shadow-sm">
              Explore All Cakes
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
