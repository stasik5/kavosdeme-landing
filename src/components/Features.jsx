import { memo, useEffect, useState, useRef } from 'react'
import { Clock, Shield, Sparkles } from 'lucide-react'
import gsap from 'gsap'

// Memoized card components to prevent re-renders
const ShufflerCard = memo(function ShufflerCard() {
  const [index, setIndex] = useState(0)
  const items = ['Minkšti baldai', 'Odinės sofos', 'Mitasalinės kėdės']
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % items.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-32 overflow-hidden">
      <div className="absolute inset-0 flex flex-col gap-2">
        {items.map((item, i) => {
          const offset = (i - index + items.length) % items.length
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
})

const TypewriterCard = memo(function TypewriterCard() {
  const [text, setText] = useState('')
  const messages = [
    'Įvertinimas per 24h...',
    'Tvari chemija taikoma...',
    'Gylis valymas aktyvuotas...'
  ]

  useEffect(() => {
    let messageIndex = 0
    let charIndex = 0
    let isDeleting = false

    const interval = setInterval(() => {
      const current = messages[messageIndex]
      
      if (!isDeleting) {
        setText(current.substring(0, charIndex + 1))
        charIndex++
        if (charIndex === current.length) {
          setTimeout(() => isDeleting = true, 2000)
        }
      } else {
        setText(current.substring(0, charIndex - 1))
        charIndex--
        if (charIndex === 0) {
          isDeleting = false
          messageIndex = (messageIndex + 1) % messages.length
        }
      }
    }, 80)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-32 bg-obsidian rounded-2xl p-4 border border-moss/20">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 bg-clay rounded-full animate-pulse"></div>
        <span className="text-ivory/60 text-xs font-mono uppercase tracking-wider">Tiesiogiai</span>
      </div>
      <div className="font-mono text-sm text-ivory">
        {text}
        <span className="inline-block w-0.5 h-4 bg-clay ml-1 animate-pulse"></span>
      </div>
    </div>
  )
})

const SchedulerCard = memo(function SchedulerCard() {
  const [day, setDay] = useState(0)
  const days = ['P', 'A', 'T', 'K', 'Pn', 'Š', 'S']

  useEffect(() => {
    const interval = setInterval(() => {
      setDay(prev => (prev + 1) % 7)
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-32">
      <div className="grid grid-cols-7 gap-1 mb-3">
        {days.map((d, i) => (
          <div
            key={i}
            className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono transition-all duration-300 ${
              i === day
                ? 'bg-clay text-ivory scale-110'
                : 'bg-moss/10 text-charcoal'
            }`}
          >
            {d}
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
})

const FeatureCard = memo(function FeatureCard({ icon: Icon, title, description, children, delay }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay,
        ease: 'power3.out'
      })
    }, cardRef)

    return () => ctx.revert()
  }, [delay])

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-5xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-moss/10 group hover:-translate-y-2"
    >
      <div className="mb-6">
        <div className="w-14 h-14 bg-moss/10 rounded-3xl flex items-center justify-center mb-4 group-hover:bg-clay/10 transition-colors duration-300">
          <Icon className="w-7 h-7 text-moss group-hover:text-clay transition-colors duration-300" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-charcoal mb-2">{title}</h3>
        <p className="text-charcoal/70">{description}</p>
      </div>
      {children}
    </div>
  )
})

export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.features-header', {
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const features = [
    {
      icon: Clock,
      title: 'Greitas aptarnavimas',
      description: 'Tą pačią dieną arba per 24 valandas',
      card: <ShufflerCard />
    },
    {
      icon: Shield,
      title: 'Tvari chemija',
      description: 'Ekologiški produktai jūsų šeimai',
      card: <TypewriterCard />
    },
    {
      icon: Sparkles,
      title: 'Visi audinių tipai',
      description: 'Medvilnė, lino, oda, aksomas ir kt.',
      card: <SchedulerCard />
    }
  ]

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="features-header text-center mb-16">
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
            <FeatureCard 
              key={index} 
              {...feature} 
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
