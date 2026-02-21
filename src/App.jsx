import { useEffect, useRef, useState } from 'react'
import { Phone, Clock, Shield, Sparkles, ChevronDown, Menu, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// NAVBAR COMPONENT
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-cream/80 backdrop-blur-xl shadow-lg border-b border-moss/10' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className={`flex items-center justify-between rounded-5xl px-8 py-4 ${
          scrolled ? 'bg-transparent' : 'bg-obsidian/20 backdrop-blur-sm'
        }`}>
          {/* Logo */}
          <a href="#" className={`text-2xl font-bold font-heading transition-colors ${
            scrolled ? 'text-moss' : 'text-ivory'
          }`}>
            Kavosdeme
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={`font-medium transition-colors ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Paslaugos</a>
            <a href="#philosophy" className={`font-medium transition-colors ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Filosofija</a>
            <a href="#protocol" className={`font-medium transition-colors ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Procesas</a>
            <a href="tel:+37061458748" className="btn-primary bg-clay text-ivory hover:bg-moss">
              <span className="relative z-10 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Skambinti
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-2xl transition-colors ${
              scrolled ? 'text-charcoal hover:bg-moss/10' : 'text-ivory hover:bg-ivory/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 bg-cream/95 backdrop-blur-xl rounded-4xl p-6 shadow-xl border border-moss/10">
            <div className="flex flex-col gap-4">
              <a href="#features" onClick={() => setMobileOpen(false)} className="text-charcoal hover:text-clay font-medium py-2">Paslaugos</a>
              <a href="#philosophy" onClick={() => setMobileOpen(false)} className="text-charcoal hover:text-clay font-medium py-2">Filosofija</a>
              <a href="#protocol" onClick={() => setMobileOpen(false)} className="text-charcoal hover:text-clay font-medium py-2">Procesas</a>
              <a href="tel:+37061458748" className="btn-primary bg-clay text-ivory text-center">
                <span className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  +370 614 58 748
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// HERO COMPONENT
function Hero() {
  const heroRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      
      tl.from(contentRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80" 
          alt="Luxury furniture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-moss via-moss/60 to-transparent opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 to-transparent"></div>
      </div>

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
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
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

          {/* Phone number display */}
          <div className="mt-8 flex items-center gap-3 text-ivory/80">
            <Phone className="w-5 h-5 text-clay" />
            <span className="font-mono text-lg tracking-wide">+370 614 58 748</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="w-6 h-10 border-2 border-ivory/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-ivory/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}

// FEATURES COMPONENT
function Features() {
  const [shufflerIndex, setShufflerIndex] = useState(0)
  const [typewriterText, setTypewriterText] = useState('')
  const [cursorDay, setCursorDay] = useState(0)
  
  const shufflerItems = [
    'Minkšti baldai',
    'Odinės sofos',
    'Mitasalinės kėdės'
  ]

  const typewriterMessages = [
    'Įvertinimas per 24h...',
    'Tvari chemija taikoma...',
    'Gylis valymas aktyvuotas...'
  ]

  const days = ['P', 'A', 'T', 'K', 'Pn', 'Š', 'S']

  // Shuffler animation
  useEffect(() => {
    const interval = setInterval(() => {
      setShufflerIndex((prev) => (prev + 1) % shufflerItems.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Typewriter animation
  useEffect(() => {
    let messageIndex = 0
    let charIndex = 0
    let isDeleting = false

    const typeInterval = setInterval(() => {
      const currentMessage = typewriterMessages[messageIndex]
      
      if (!isDeleting) {
        setTypewriterText(currentMessage.substring(0, charIndex + 1))
        charIndex++
        
        if (charIndex === currentMessage.length) {
          setTimeout(() => isDeleting = true, 2000)
        }
      } else {
        setTypewriterText(currentMessage.substring(0, charIndex - 1))
        charIndex--
        
        if (charIndex === 0) {
          isDeleting = false
          messageIndex = (messageIndex + 1) % typewriterMessages.length
        }
      }
    }, 80)

    return () => clearInterval(typeInterval)
  }, [])

  // Cursor scheduler animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorDay((prev) => (prev + 1) % 7)
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: Clock,
      title: 'Greitas aptarnavimas',
      description: 'Tą pačią dieną arba per 24 valandas',
      card: (
        <div className="relative h-32 overflow-hidden">
          <div className="absolute inset-0 flex flex-col gap-2">
            {shufflerItems.map((item, i) => {
              const offset = (i - shufflerIndex + shufflerItems.length) % shufflerItems.length
              const translateY = offset * 40
              const opacity = offset === 0 ? 1 : offset === 1 ? 0.3 : 0
              
              return (
                <div
                  key={i}
                  className="bg-cream border-2 border-moss/20 rounded-2xl px-4 py-2 transition-all duration-500 ease-out"
                  style={{
                    transform: `translateY(${translateY}px) scale(${offset === 0 ? 1 : 0.95})`,
                    opacity
                  }}
                >
                  <p className="font-mono text-sm text-charcoal">{item}</p>
                </div>
              )
            })}
          </div>
        </div>
      )
    },
    {
      icon: Shield,
      title: 'Tvari chemija',
      description: 'Ekologiški produktai jūsų šeimai',
      card: (
        <div className="h-32 bg-obsidian rounded-2xl p-4 border border-moss/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-clay rounded-full animate-pulse"></div>
            <span className="text-ivory/60 text-xs font-mono uppercase tracking-wider">Tiesiogiai</span>
          </div>
          <div className="font-mono text-sm text-ivory">
            {typewriterText}
            <span className="inline-block w-0.5 h-4 bg-clay ml-1 animate-pulse"></span>
          </div>
        </div>
      )
    },
    {
      icon: Sparkles,
      title: 'Visi audinių tipai',
      description: 'Medvilnė, lino, oda, aksomas ir kt.',
      card: (
        <div className="h-32">
          <div className="grid grid-cols-7 gap-1 mb-3">
            {days.map((day, i) => (
              <div
                key={i}
                className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono transition-all duration-300 ${
                  i === cursorDay
                    ? 'bg-clay text-ivory scale-110'
                    : 'bg-moss/10 text-charcoal'
                }`}
              >
                {day}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-charcoal/60">Rezervuota</span>
            <div className="w-6 h-6 bg-moss rounded-full flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-ivory" />
            </div>
          </div>
        </div>
      )
    }
  ]

  return (
    <section id="features" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-moss/10 text-moss rounded-4xl text-sm font-mono tracking-wider mb-4">
            PASLAUGOS
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Kodėl <span className="font-drama italic text-clay">Kavosdeme</span>?
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Profesionalus baldų valymas su dėmesiu detalėms ir jūsų patogumui
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-5xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-moss/10 group hover:-translate-y-2"
            >
              <div className="mb-6">
                <div className="w-14 h-14 bg-moss/10 rounded-3xl flex items-center justify-center mb-4 group-hover:bg-clay/10 transition-colors">
                  <feature.icon className="w-7 h-7 text-moss group-hover:text-clay transition-colors" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-charcoal mb-2">
                  {feature.title}
                </h3>
                <p className="text-charcoal/70">
                  {feature.description}
                </p>
              </div>
              
              {feature.card}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// PHILOSOPHY COMPONENT
function Philosophy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.philosophy-text', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top center',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out'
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
          className="w-full h-full object-cover opacity-20"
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

        <div className="philosophy-text mt-16 flex flex-wrap gap-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">EKALOGIŠKA</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">PROFESIONALU</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-clay rounded-full"></div>
            <span className="text-ivory font-mono text-sm tracking-wider">PATIKIMA</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// PROTOCOL COMPONENT
function Protocol() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Sticky stacking animation
      const cards = gsap.utils.toArray('.protocol-card')
      
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true
            },
            scale: 0.9,
            filter: 'blur(20px)',
            opacity: 0.5,
            ease: 'power2.inOut'
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const steps = [
    {
      number: '01',
      title: 'Nemokamas įvertinimas',
      description: 'Apsilankome ir įvertiname jūsų baldus bei pasiūlome geriausią sprendimą.',
      icon: '🔍'
    },
    {
      number: '02',
      title: 'Tvarus valymas',
      description: 'Naudojame ekologiškus produktus, kurie saugūs šeimai ir naminiams gyvūnams.',
      icon: '🌱'
    },
    {
      number: '03',
      title: 'Rezultatas',
      description: 'Jūsų baldai atrodo kaip nauji, apsaugoti nuo ateities dėmių.',
      icon: '✨'
    }
  ]

  return (
    <section id="protocol" ref={sectionRef} className="bg-cream py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-moss/10 text-moss rounded-4xl text-sm font-mono tracking-wider mb-4">
            PROCESAS
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Kaip mes <span className="font-drama italic text-clay">dirbame</span>
          </h2>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="protocol-card bg-white rounded-5xl p-8 md:p-12 shadow-xl border border-moss/10 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-moss/10 rounded-4xl flex items-center justify-center text-4xl">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA COMPONENT
function CTA() {
  return (
    <section className="bg-moss py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-clay/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ivory/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-ivory mb-6">
          Paruoškite savo baldus <span className="font-drama italic text-clay">naujam gyvenimui</span>
        </h2>
        <p className="text-ivory/80 text-xl mb-10 max-w-2xl mx-auto">
          Susisiekite šiandien ir gaukite nemokamą įvertinimą per 24 valandas
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="tel:+37061458748" 
            className="btn-primary bg-clay text-ivory hover:bg-ivory hover:text-moss group text-xl px-12 py-6"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Phone className="w-6 h-6 group-hover:animate-pulse" />
              +370 614 58 748
            </span>
          </a>
        </div>

        <div className="mt-8 text-ivory/60 font-mono text-sm">
          Skambinkite dabar • Atsiliepiame per 1 valandą
        </div>
      </div>
    </section>
  )
}

// FOOTER COMPONENT
function Footer() {
  return (
    <footer className="bg-obsidian rounded-t-[4rem] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-heading text-3xl font-bold text-ivory mb-4">Kavosdeme</h3>
            <p className="text-ivory/60 mb-6 max-w-md">
              Profesionalus baldų valymas Vilniuje. Tvari chemija, visi audinių tipai, 
              greitas aptarnavimas jau daugiau nei 10 metų.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-ivory/40 font-mono text-xs tracking-wider">SYSTEM OPERATIONAL</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-ivory mb-4">Nuorodos</h4>
            <div className="space-y-3">
              <a href="#features" className="block text-ivory/60 hover:text-clay transition-colors">Paslaugos</a>
              <a href="#philosophy" className="block text-ivory/60 hover:text-clay transition-colors">Filosofija</a>
              <a href="#protocol" className="block text-ivory/60 hover:text-clay transition-colors">Procesas</a>
              <a href="tel:+37061458748" className="block text-ivory/60 hover:text-clay transition-colors">Kontaktai</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-ivory mb-4">Kontaktai</h4>
            <div className="space-y-3">
              <a href="tel:+37061458748" className="flex items-center gap-2 text-ivory/60 hover:text-clay transition-colors">
                <Phone className="w-4 h-4" />
                +370 614 58 748
              </a>
              <p className="text-ivory/60">Vilnius, Lietuva</p>
            </div>
          </div>
        </div>

        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ivory/40 text-sm">
            © {new Date().getFullYear()} Kavosdeme. Visos teisės saugomos.
          </p>
          <p className="text-ivory/40 text-sm">
            Baldų valymas Vilniuje • <a href="https://kavosdeme.lt" className="hover:text-clay transition-colors">kavosdeme.lt</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

// MAIN APP
function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
