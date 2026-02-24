import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const steps = [
  {
    number: '01',
    title: 'Nemokamas įvertinimas',
    description: 'Apsilankome ir įvertiname jūsų baldus bei pasiūlome geriausią sprendimą. Gauti pasiūlymą galite per 24 valandas.',
    icon: '🔍',
    gradient: 'from-clay/20 to-clay/5'
  },
  {
    number: '02',
    title: 'Tvarus valymas',
    description: 'Naudojame ekologiškus produktus, kurie saugūs šeimai, vaikams ir naminiams gyvūnams. Jokių agresyvių chemikalų.',
    icon: '🌱',
    gradient: 'from-moss/20 to-moss/5'
  },
  {
    number: '03',
    title: 'Rezultatas',
    description: 'Jūsų baldai atrodo kaip nauji, apsaugoti nuo ateities dėmių. Suteikiame garantiją dėl kokybės.',
    icon: '✨',
    gradient: 'from-clay/20 to-clay/5'
  }
]

export default function Protocol() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.protocol-header', {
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

      // Sticky stacking animation
      const cards = gsap.utils.toArray('.protocol-card')
      
      cards.forEach((card, i) => {
        // Reveal animation
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          y: 80,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        })

        // Stack effect
        if (i < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true
            },
            scale: 0.92,
            filter: 'blur(8px)',
            opacity: 0.4,
            ease: 'power2.inOut'
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="protocol" ref={sectionRef} className="bg-cream py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="protocol-header text-center mb-16">
          <span className="inline-block px-4 py-2 bg-moss/10 text-moss rounded-4xl text-sm font-mono tracking-wider mb-4">
            PROCESAS
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Kaip mes <span className="font-drama italic text-clay">dirbame</span>
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Paprastas procesas, nuo pirmojo skambučio iki tobulo rezultato
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="protocol-card bg-white rounded-5xl p-8 md:p-12 shadow-xl border border-moss/10 transition-all duration-300 sticky-card"
              style={{ zIndex: steps.length - index }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-5xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-moss/20 to-clay/10 rounded-4xl flex items-center justify-center text-4xl shadow-lg">
                    {step.icon}
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="font-mono text-2xl text-clay tracking-wider">{step.number}</span>
                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-charcoal">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-charcoal/70 text-lg leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>

                {/* Timeline connector */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full h-8 w-0.5 bg-gradient-to-b from-moss/30 to-transparent" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
