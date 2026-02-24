import { useEffect, useRef, useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import gsap from 'gsap'

const testimonials = [
  {
    name: 'Jurga Petrauskienė',
    role: 'Namų šeimininkė',
    location: 'Vilnius',
    rating: 5,
    text: 'Sofa atrodo kaip nauja! Po 10 metų naudojimo galvojau, kad reikės išmesti, bet Kavosdeme atliko stebuklą. Labai rekomenduoju.',
    avatar: 'J'
  },
  {
    name: 'Mantas Kazlauskas',
    role: 'Restorano savininkas',
    location: 'Vilnius',
    rating: 5,
    text: 'Mūsų restorano baldai nuolat patiria dėmes. Komanda atvažiavo po kelių valandų po skambučio. Greitai ir profesionaliai.',
    avatar: 'M'
  },
  {
    name: 'Asta Žilionienė',
    role: 'Interjero dizainerė',
    location: 'Vilnius',
    rating: 5,
    text: 'Dirbu su Kavosdeme jau 3 metus. Visada rekomenduoju klientams, nes žinau, kad rezultatas bus tobulas. Ekologiška chemija - svarbu mano klientams.',
    avatar: 'A'
  },
  {
    name: 'Kęstutis Vaitiekūnas',
    role: 'Biuro vadovas',
    location: 'Vilnius',
    rating: 5,
    text: 'Mūsų biuro kėdės po 5 metų atrodė prastai. Po valymo - kaip naujos. Sutaupėme tūkstančius eurų, nereikėjo pirkti naujų.',
    avatar: 'K'
  }
]

export default function Testimonials() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials-content', {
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

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const next = () => setActiveIndex(prev => (prev + 1) % testimonials.length)
  const prev = () => setActiveIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-clay/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-moss/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="testimonials-content">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-clay/10 text-clay rounded-4xl text-sm font-mono tracking-wider mb-4">
              ATSILIEPIMAI
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Ką sako mūsų <span className="font-drama italic text-clay">klientai</span>
            </h2>
            <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
              Daugiau nei 200 laimingų klientų Vilniuje ir apylinkėse
            </p>
          </div>

          {/* Main testimonial */}
          <div className="relative">
            <div className="bg-cream rounded-5xl p-8 md:p-12 shadow-xl border border-moss/10 relative">
              {/* Quote icon */}
              <Quote className="absolute top-8 right-8 w-16 h-16 text-clay/10" />
              
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-clay fill-clay" />
                  ))}
                </div>

                {/* Text */}
                <blockquote className="text-xl md:text-2xl text-charcoal font-light leading-relaxed mb-8">
                  "{testimonials[activeIndex].text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-clay/20 flex items-center justify-center text-xl font-bold text-clay">
                    {testimonials[activeIndex].avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-heading font-bold text-charcoal">
                      {testimonials[activeIndex].name}
                    </div>
                    <div className="text-charcoal/60 text-sm">
                      {testimonials[activeIndex].role} • {testimonials[activeIndex].location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full bg-moss/10 hover:bg-moss/20 flex items-center justify-center transition-colors duration-300"
              >
                <ChevronLeft className="w-5 h-5 text-moss" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      i === activeIndex ? 'bg-clay w-8' : 'bg-moss/20 hover:bg-moss/40'
                    }`}
                  />
                ))}
              </div>

              <button 
                onClick={next}
                className="w-12 h-12 rounded-full bg-moss/10 hover:bg-moss/20 flex items-center justify-center transition-colors duration-300"
              >
                <ChevronRight className="w-5 h-5 text-moss" />
              </button>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8 border-t border-moss/10">
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-moss mb-1">10+</div>
              <div className="text-charcoal/60 text-sm">Metų patirtis</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-moss mb-1">200+</div>
              <div className="text-charcoal/60 text-sm">Laimingų klientų</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-moss mb-1">4.9</div>
              <div className="text-charcoal/60 text-sm">Vidutinis įvertinimas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-moss mb-1">100%</div>
              <div className="text-charcoal/60 text-sm">Ekologiška</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
