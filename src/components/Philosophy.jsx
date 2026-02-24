import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Philosophy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on background
      gsap.to('.philosophy-bg', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        },
        y: -50,
        ease: 'none'
      })

      // Text reveals
      gsap.from('.philosophy-text', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top center',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08, // Skill spec: 0.08 for text
        ease: 'power3.out'
      })

      // Badges animation
      gsap.from('.philosophy-badge', {
        scrollTrigger: {
          trigger: '.philosophy-badges',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="philosophy" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background with parallax */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80" 
          alt="Interior texture"
          loading="lazy"
          className="philosophy-bg w-full h-[120%] object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-moss/95"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="philosophy-text mb-12">
          <p className="text-ivory/70 text-xl md:text-2xl font-light leading-relaxed mb-4">
            Dauguma baldų valymo paslaugų sutelkia dėmesį į:
          </p>
          <p className="text-ivory/50 text-lg md:text-xl font-light pl-8 border-l-2 border-ivory/20">
            greitį, kainą ir paviršutinišką rezultatą.
          </p>
        </div>

        <div className="philosophy-text">
          <p className="text-ivory/70 text-xl md:text-2xl font-light leading-relaxed mb-4">
            Mes sutelkiame dėmesį į:
          </p>
          <p className="text-4xl md:text-6xl lg:text-7xl font-drama italic text-clay leading-tight">
            gylį, tvarumą ir ilgalaikę jūsų baldų apsaugą.
          </p>
        </div>

        <div className="philosophy-badges mt-16 flex flex-wrap gap-6">
          <div className="philosophy-badge flex items-center gap-3 px-6 py-3 bg-ivory/10 backdrop-blur-sm rounded-full">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">EKOLOGIŠKA</span>
          </div>
          <div className="philosophy-badge flex items-center gap-3 px-6 py-3 bg-ivory/10 backdrop-blur-sm rounded-full">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">PROFESIONALU</span>
          </div>
          <div className="philosophy-badge flex items-center gap-3 px-6 py-3 bg-ivory/10 backdrop-blur-sm rounded-full">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">PATIKIMA</span>
          </div>
          <div className="philosophy-badge flex items-center gap-3 px-6 py-3 bg-ivory/10 backdrop-blur-sm rounded-full">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">GREITA</span>
          </div>
        </div>
      </div>
    </section>
  )
}
