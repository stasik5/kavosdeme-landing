import { useEffect, useRef, useState } from 'react'
import { Phone, ChevronDown } from 'lucide-react'
import gsap from 'gsap'

export default function Hero() {
  const heroRef = useRef(null)
  const contentRef = useRef(null)
  const bgRef = useRef(null)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation with proper stagger
      const tl = gsap.timeline()
      
      tl.from(contentRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.08, // Skill spec: 0.08 for text
        ease: 'power3.out'
      })

      // Parallax on scroll
      gsap.to(bgRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        },
        y: 100,
        scale: 1.1,
        ease: 'none'
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-end overflow-hidden">
      {/* Blur placeholder */}
      <div className="absolute inset-0 bg-moss">
        <div className="w-full h-full bg-gradient-to-br from-moss via-moss/80 to-obsidian animate-pulse" />
      </div>

      {/* Background Image with lazy loading */}
      <img 
        ref={bgRef}
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80" 
        alt="Luxury furniture"
        loading="eager"
        fetchPriority="high"
        onLoad={() => setImageLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-moss via-moss/60 to-transparent opacity-90"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 to-transparent"></div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-32 w-full">
        <div className="max-w-3xl">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-clay/20 backdrop-blur-sm text-ivory rounded-4xl text-sm font-mono tracking-wider">
              VILNIUS • LIETUVA
            </span>
          </div>

          <h1 className="font-heading text-ivory mb-6">
            <span className="block text-3xl md:text-4xl font-semibold tracking-tight">
              Baldų valymas yra
            </span>
            <span className="block text-6xl md:text-8xl lg:text-9xl font-drama italic font-normal mt-2 text-clay">
              menas.
            </span>
          </h1>

          <p className="text-ivory/90 text-xl md:text-2xl mb-8 max-w-2xl font-light leading-relaxed">
            Profesionalus baldų valymas Vilniuje. Tvari chemija, visi audinių tipai, 
            greitas aptarnavimas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="tel:+37061458748" 
              className="btn-primary bg-clay text-ivory hover:bg-ivory hover:text-moss group"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 text-lg">
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                Skambinti dabar
              </span>
            </a>
            <a 
              href="#features" 
              className="btn-primary bg-ivory/10 backdrop-blur-sm text-ivory border border-ivory/30 hover:bg-ivory hover:text-moss"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 text-lg">
                Sužinoti daugiau
                <ChevronDown className="w-5 h-5 animate-bounce" />
              </span>
            </a>
          </div>

          {/* Trust badge */}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3 text-ivory/80">
              <Phone className="w-5 h-5 text-clay" />
              <span className="font-mono text-lg tracking-wide">+370 614 58 748</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-clay/30 border-2 border-moss flex items-center justify-center text-xs text-ivory font-bold">
                    {['J', 'M', 'A', 'K'][i-1]}
                  </div>
                ))}
              </div>
              <span className="text-ivory/70 text-sm">
                <strong className="text-ivory">200+</strong> laimingų klientų
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 hidden lg:block animate-bounce">
        <div className="w-6 h-10 border-2 border-ivory/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-ivory/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}
