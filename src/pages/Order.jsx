import { useState } from 'react'

function Order() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    cakeType: "",
    flavor: "",
    theme: "",
    size: "",
    date: "",
    message: ""
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const message = `🎂 NEW CAKE ORDER 🎂\n-------------------\n👤 Name: ${formData.name}\n📞 Phone: ${formData.phone}\n🎂 Type: ${formData.cakeType}\n😋 Flavor: ${formData.flavor}\n🎨 Theme: ${formData.theme}\n📏 Size: ${formData.size}\n📅 Date: ${formData.date}\n💬 Notes: ${formData.message}`.trim()
    const phoneNumber = "1XXXXXXXXXX"
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-8">
        <div className="bg-white border border-[#f0e6dd] rounded-3xl p-16 text-center max-w-lg shadow-2xl shadow-[#e5dcd6]/30">
          <div className="w-20 h-20 bg-gradient-to-br from-[#fdf5f2] to-[#f2e6dc] text-[#9e705b] rounded-full flex items-center justify-center text-3xl mx-auto mb-6 shadow-inner border border-[#f0e6dd]">
            ✓
          </div>
          <h2 className="text-3xl font-serif font-bold text-[#3b2d24] mb-4">Request Sent!</h2>
          <p className="text-[#6e5d50] mb-8 leading-relaxed font-light">
            Your custom cake request has been opened in WhatsApp. Just hit send, and I'll get back to you personally as soon as I pull my hands out of the flour!
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-shimmer px-8 py-3 bg-[#4a3f35] text-white rounded-full font-medium shadow-md hover:bg-[#3b2d24] transition-colors"
          >
            Start Another Order
          </button>
        </div>
      </div>
    )
  }

  const inputClass = "w-full bg-[#fdfaf7] border border-[#e5dcd6] rounded-xl px-5 py-3.5 text-sm text-[#4a3f35] focus:outline-none focus:ring-2 focus:ring-[#eebb99]/50 focus:border-[#eebb99] transition-all font-light"
  const labelClass = "block text-[#6e5d50] text-sm font-medium mb-1.5 ml-1"

  return (
    <div className="min-h-screen pb-24">

      {/* Hero Header */}
      <section className="inner-hero">
        <div className="absolute w-96 h-96 rounded-full border border-white/[0.05] -top-32 -right-20" aria-hidden="true" />
        <div className="absolute w-56 h-56 rounded-full border border-white/[0.05] -bottom-16 -left-10" aria-hidden="true" />
        <div className="absolute w-40 h-40 rounded-full border border-[#eebb99]/[0.07] top-8 left-[20%]" aria-hidden="true" />
        <div className="relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/[0.10] text-[#eebb99] text-xs font-bold tracking-widest uppercase mb-5 border border-white/[0.10]">
            Custom Orders
          </span>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-5">Let's Bake Magic</h1>
          <p className="text-lg text-[#d4b9a8] max-w-2xl mx-auto font-light">
            Fill out the details below. This will open a WhatsApp chat directly with me to discuss your custom order.
          </p>
        </div>
      </section>

      {/* Order Form */}
      <section className="py-16 px-8">
        <div className="bg-white border border-[#f0e6dd] max-w-3xl mx-auto rounded-3xl p-10 lg:p-16 shadow-2xl shadow-[#e5dcd6]/30">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" onSubmit={handleSubmit}>

            <div>
              <label className={labelClass}>Your Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="First & Last Name" className={inputClass} required />
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="(555) 555-5555" className={inputClass} required />
            </div>

            <div>
              <label className={labelClass}>Cake Style</label>
              <select name="cakeType" value={formData.cakeType} onChange={handleChange} className={inputClass} required>
                <option value="">Select a style</option>
                <option>Classic Layers</option>
                <option>Tiered Celebration</option>
                <option>Minimalist Buttercream</option>
                <option>Fully Custom Theme</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Flavor Profile</label>
              <select name="flavor" value={formData.flavor} onChange={handleChange} className={inputClass} required>
                <option value="">Select a flavor</option>
                <option>Classic Vanilla Bean</option>
                <option>Rich Dark Chocolate</option>
                <option>Fresh Strawberry Cream</option>
                <option>Alphonso Mango</option>
                <option>Red Velvet Classic</option>
                <option>Caramel Butterscotch</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Event / Theme Ideas (Optional)</label>
              <input type="text" name="theme" value={formData.theme} onChange={handleChange} placeholder="e.g. Garden Party, Superhero" className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Cake Size</label>
              <select name="size" value={formData.size} onChange={handleChange} className={inputClass} required>
                <option value="">Select a size</option>
                <option>Small (6-8 slices)</option>
                <option>Medium (12-15 slices)</option>
                <option>Large (20-25 slices)</option>
                <option>Tiered (30+ slices)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Date Needed By</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} required />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Additional Notes / Preferences</label>
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Any allergies, color preferences, or special requests?" rows={4} className={`${inputClass} resize-none`} />
            </div>

            <div className="md:col-span-2 mt-4 text-center">
              <button
                type="submit"
                className="btn-shimmer w-full md:w-auto px-12 py-4 bg-[#4a3f35] text-white rounded-full font-medium shadow-xl hover:bg-[#3b2d24] hover:shadow-2xl transition-all outline-none"
              >
                Send to WhatsApp 💬
              </button>
            </div>

          </form>
        </div>
      </section>

    </div>
  )
}

export default Order
