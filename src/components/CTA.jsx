import { useEffect, useRef } from 'react'
import { Phone, Clock, CheckCircle } from 'lucide-react'
import gsap from 'gsap'

export default function CTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-moss py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-clay/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ivory/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center cta-content">
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-ivory mb-6">
          Paruoškite savo baldus <span className="font-drama italic text-clay">naujam gyvenimui</span>
        </h2>
        <p className="text-ivory/80 text-xl mb-10 max-w-2xl mx-auto">
          Susisiekite šiandien ir gaukite nemokamą įvertinimą per 24 valandas
        </p>

        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {[
            'Nemokamas įvertinimas',
            'Tvari chemija',
            'Garantija'
          ].map((benefit, i) => (
            <div key={i} className="flex items-center gap-2 text-ivory/90">
              <CheckCircle className="w-5 h-5 text-clay" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a 
            href="tel:+37061458748" 
            className="btn-primary bg-clay text-ivory hover:bg-ivory hover:text-moss group text-xl px-12 py-6"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Phone className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              +370 614 58 748
            </span>
          </a>
        </div>

        {/* Response time */}
        <div className="flex items-center justify-center gap-2 text-ivory/60">
          <Clock className="w-4 h-4" />
          <span className="font-mono text-sm">
            Atsiliepiame per 1 valandą • Dirbame I-V 8:00-18:00
          </span>
        </div>
      </div>
    </section>
  )
}
