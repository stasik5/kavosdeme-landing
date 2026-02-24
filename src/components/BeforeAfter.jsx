import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const comparisons = [
  {
    before: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&sat=-100&bri=-10',
    after: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    title: 'Sofos valymas',
    description: '5 metų senumo sofa'
  },
  {
    before: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80&sat=-100&bri=-10',
    after: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80',
    title: 'Kėdžių atnaujinimas',
    description: 'Restorano interjeras'
  },
  {
    before: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80&sat=-100&bri=-10',
    after: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    title: 'Kilimų valymas',
    description: 'Namų aplinka'
  }
]

function ComparisonSlider({ before, after, title, description }) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const containerRef = useRef(null)
  const isDragging = useRef(false)

  const handleMove = (clientX) => {
    if (!isDragging.current || !containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseDown = () => isDragging.current = true
  const handleMouseUp = () => isDragging.current = false

  useEffect(() => {
    const handleGlobalMouseUp = () => isDragging.current = false
    window.addEventListener('mouseup', handleGlobalMouseUp)
    window.addEventListener('touchend', handleGlobalMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp)
      window.removeEventListener('touchend', handleGlobalMouseUp)
    }
  }, [])

  return (
    <div className="relative group">
      <div 
        ref={containerRef}
        className="relative aspect-[4/3] rounded-4xl overflow-hidden cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        {/* After image (full) */}
        <img 
          src={after} 
          alt="After cleaning"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before image (clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src={before} 
            alt="Before cleaning"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark overlay for before */}
          <div className="absolute inset-0 bg-obsidian/20" />
        </div>

        {/* Slider line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-ivory z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-ivory rounded-full shadow-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-obsidian/60 backdrop-blur-sm rounded-full text-ivory text-xs font-mono">
          PRIEŠ
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 bg-moss/60 backdrop-blur-sm rounded-full text-ivory text-xs font-mono">
          PO
        </div>
      </div>

      {/* Title */}
      <div className="mt-4">
        <h4 className="font-heading font-bold text-charcoal">{title}</h4>
        <p className="text-charcoal/60 text-sm">{description}</p>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })

      gsap.from('.gallery-item', {
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="gallery-header text-center mb-16">
          <span className="inline-block px-4 py-2 bg-moss/10 text-moss rounded-4xl text-sm font-mono tracking-wider mb-4">
            REZULTATAI
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Prieš ir <span className="font-drama italic text-clay">po</span>
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Temkite slankiklį, kad pamatytumėte skirtumą
          </p>
        </div>

        <div className="gallery-grid grid md:grid-cols-3 gap-8">
          {comparisons.map((item, index) => (
            <div key={index} className="gallery-item">
              <ComparisonSlider {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
