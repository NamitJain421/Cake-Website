function About() {
  return (
    <div className="min-h-screen">

      {/* Hero Header */}
      <section className="inner-hero">
        <div className="absolute w-96 h-96 rounded-full border border-white/[0.05] -top-32 -right-20" aria-hidden="true" />
        <div className="absolute w-64 h-64 rounded-full border border-white/[0.05] -bottom-20 -left-12" aria-hidden="true" />
        <div className="absolute w-44 h-44 rounded-full border border-[#eebb99]/[0.07] top-6 right-[22%]" aria-hidden="true" />
        <div className="relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/[0.10] text-[#eebb99] text-xs font-bold tracking-widest uppercase mb-5 border border-white/[0.10]">
            Who We Are
          </span>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-5">
            A passion for baking,<br />a love for <span className="italic text-[#eebb99]">people.</span>
          </h1>
          <p className="text-lg text-[#d4b9a8] max-w-2xl mx-auto font-light">
            Discover the heart and soul behind Leena Eggless Creations.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">

          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#eebb99] to-[#d4956e] rounded-2xl transform translate-x-4 translate-y-4 opacity-60" />
              <img
                src="/All Cakes/Custom Theme Cakes/508375249_718650797766922_2004362124830812067_n.jpg"
                alt="Baker Kitchen"
                className="relative rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#f2e9e1] text-[#8c6b5d] text-xs font-bold tracking-widest uppercase mb-4">
              Our Story
            </span>
            <h2 className="text-4xl font-serif font-bold text-[#3b2d24] mb-8 leading-tight">
              Homemade goodness,<br />made <span className="italic text-[#9e705b]">with love.</span>
            </h2>

            <div className="space-y-6 text-[#5c4d43] font-light leading-relaxed text-lg pb-8 border-b border-[#e5dcd6]">
              <p>
                What started as a simple desire to bake eggless cakes for family and friends has grown into
                something truly special. Leena discovered early on that egg-free didn't have to mean flavor-free.
              </p>
              <p>
                Operating out of her cozy home kitchen, she began experimenting, substituting, and perfecting her
                recipes until they were better than traditional cakes. Soon, neighbors were knocking, friends were
                calling, and orders started pouring in.
              </p>
              <p>
                Every single cake is baked from scratch using only the finest, purest ingredients.
                There are no shortcuts, no commercial mixes, and absolutely no eggs. Just pure homemade goodness.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-serif font-bold text-[#3b2d24] mb-4">Our Promise</h3>
              <ul className="space-y-3">
                {[
                  "100% Eggless baking environment",
                  "Premium, high-quality ingredients",
                  "Baked fresh to order, never frozen",
                  "Customized with care and attention"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#6e5d50]">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#f2e9e1] flex items-center justify-center text-[#9e705b] text-xs font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-8 section-textured">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#3b2d24] mb-4">Frequently Asked Questions</h2>
            <span className="accent-bar" />
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How far in advance do I need to place an order?",
                a: "We ask for at least 7 days' notice for standard cakes, and 14 days for custom themes or tiered cakes, to ensure we can source the perfect ingredients and devote the right amount of time to your design."
              },
              {
                q: "Do you offer delivery or is it pick-up only? And where are you located?",
                a: "We are a home bakery. Currently, all orders are pick-up only to ensure the cake travels safely. We provide a sturdy box and travel instructions to make sure it arrives in perfect condition!"
              },
              {
                q: "Are your cakes nut-free or gluten-free, or just eggless?",
                a: "Our kitchen is completely 100% eggless. However, we do process standard wheat flour and various nuts in our kitchen. If you have severe allergies, please let us know in your order notes so we can discuss the safest options for you."
              }
            ].map((faq, i) => (
              <div key={i} className="faq-card rounded-2xl p-8 border border-[#f0e6dd]">
                <h3 className="text-xl font-serif font-bold text-[#3b2d24] mb-3">{faq.q}</h3>
                <p className="text-[#6e5d50] leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default About
