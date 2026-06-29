import { useState, useEffect } from 'react'

const initialMockReview = {
  id: "mock-1",
  name: "Sarah Jenkins",
  rating: 5,
  date: "2024-03-15",
  text: "Absolutely phenomenal! Ordered the Classic Vanilla Dream for my mother's birthday and no one could believe it was eggless. The sponge was so light and the cream was perfectly balanced, not too sweet. Leena is truly an artist. Will be ordering for every family occasion from now on!"
}

function Reviews() {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('leenas-reviews')
    if (saved) return JSON.parse(saved)
    return [initialMockReview]
  })

  const [formData, setFormData] = useState({ name: "", rating: 5, text: "" })

  useEffect(() => {
    localStorage.setItem('leenas-reviews', JSON.stringify(reviews))
  }, [reviews])

  function handleChange(e) {
    const value = e.target.name === 'rating' ? parseInt(e.target.value) : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!formData.name.trim() || !formData.text.trim()) return
    const newReview = {
      id: Date.now().toString(),
      name: formData.name,
      rating: formData.rating,
      date: new Date().toISOString().split('T')[0],
      text: formData.text
    }
    setReviews([newReview, ...reviews])
    setFormData({ name: "", rating: 5, text: "" })
  }

  const renderStars = (rating) => Array(5).fill(0).map((_, i) => (
    <span key={i} className={i < rating ? "text-[#eebb99]" : "text-[#e5dcd6]"}>★</span>
  ))

  const inputClass = "w-full bg-[#fdfaf7] border border-[#e5dcd6] rounded-xl px-5 py-3.5 text-sm text-[#4a3f35] focus:outline-none focus:ring-2 focus:ring-[#eebb99]/50 focus:border-[#eebb99] transition-all font-light"
  const labelClass = "block text-[#6e5d50] text-sm font-medium mb-1.5 ml-1"

  return (
    <div className="min-h-screen pb-24">

      {/* Hero Header */}
      <section className="inner-hero">
        <div className="absolute w-96 h-96 rounded-full border border-white/[0.05] -top-32 -right-20" aria-hidden="true" />
        <div className="absolute w-56 h-56 rounded-full border border-white/[0.05] -bottom-16 -left-10" aria-hidden="true" />
        <div className="absolute w-44 h-44 rounded-full border border-[#eebb99]/[0.07] top-8 right-[28%]" aria-hidden="true" />
        <div className="relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/[0.10] text-[#eebb99] text-xs font-bold tracking-widest uppercase mb-5 border border-white/[0.10]">
            Testimonials
          </span>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-5">Customer Love</h1>
          <p className="text-lg text-[#d4b9a8] max-w-2xl mx-auto font-light">
            Read what others have to say about our handcrafted eggless cakes, or leave a review of your own!
          </p>
        </div>
      </section>

      <section className="py-16 px-8 max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">

        {/* Submit Form */}
        <div className="lg:w-1/3">
          <div className="bg-white border border-[#f0e6dd] rounded-3xl p-8 shadow-xl shadow-[#e5dcd6]/30 sticky top-32">
            <h2 className="text-2xl font-serif font-bold text-[#3b2d24] mb-6">Leave a Review</h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className={labelClass}>Your Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="First & Last Name" className={inputClass} required />
              </div>

              <div>
                <label className={labelClass}>Rating</label>
                <select name="rating" value={formData.rating} onChange={handleChange} className={inputClass} required>
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Great</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star — Poor</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Your Review</label>
                <textarea name="text" value={formData.text} onChange={handleChange} placeholder="Tell us how much you loved your cake!" rows={4} className={`${inputClass} resize-none`} required />
              </div>

              <button
                type="submit"
                className="btn-shimmer w-full px-8 py-3.5 bg-[#4a3f35] text-white rounded-full font-medium shadow-md hover:bg-[#3b2d24] transition-colors mt-2"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>

        {/* Reviews Feed */}
        <div className="lg:w-2/3 space-y-6">
          <h3 className="text-2xl font-serif font-bold text-[#3b2d24] mb-8 pb-4 border-b border-[#f0e6dd]">
            Recent Reviews <span className="text-[#9e705b]">({reviews.length})</span>
          </h3>

          {reviews.map((review) => (
            <div key={review.id} className="review-card bg-white p-8 rounded-2xl border border-[#f0e6dd] shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-[#3b2d24]">{review.name}</h4>
                  <p className="text-xs text-[#a3978f] mt-1 tracking-wide">{review.date}</p>
                </div>
                <div className="text-xl tracking-widest" aria-label={`Rated ${review.rating} out of 5 stars`}>
                  {renderStars(review.rating)}
                </div>
              </div>
              <p className="text-[#6e5d50] leading-relaxed font-light italic">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

      </section>

    </div>
  )
}

export default Reviews
