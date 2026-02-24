import { useEffect, useState } from 'react'
import { Phone, Menu, X } from 'lucide-react'

export default function Navbar() {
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
          <a href="#" className={`text-2xl font-bold font-heading transition-colors ${
            scrolled ? 'text-moss' : 'text-ivory'
          }`}>
            Kavosdeme
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={`font-medium transition-all duration-300 hover:-translate-y-0.5 ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Paslaugos</a>
            <a href="#philosophy" className={`font-medium transition-all duration-300 hover:-translate-y-0.5 ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Filosofija</a>
            <a href="#testimonials" className={`font-medium transition-all duration-300 hover:-translate-y-0.5 ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Atsiliepimai</a>
            <a href="#protocol" className={`font-medium transition-all duration-300 hover:-translate-y-0.5 ${
              scrolled ? 'text-charcoal hover:text-clay' : 'text-ivory hover:text-clay'
            }`}>Procesas</a>
            <a href="tel:+37061458748" className="btn-primary bg-clay text-ivory hover:bg-moss">
              <span className="relative z-10 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Skambinti
              </span>
            </a>
          </div>

          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-2xl transition-colors ${
              scrolled ? 'text-charcoal hover:bg-moss/10' : 'text-ivory hover:bg-ivory/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-4 bg-cream/95 backdrop-blur-xl rounded-4xl p-6 shadow-xl border border-moss/10">
            <div className="flex flex-col gap-4">
              <a href="#features" onClick={() => setMobileOpen(false)} className="text-charcoal hover:text-clay font-medium py-2">Paslaugos</a>
              <a href="#philosophy" onClick={() => setMobileOpen(false)} className="text-charcoal hover:text-clay font-medium py-2">Filosofija</a>
              <a href="#testimonials" onClick={() => setMobileOpen(false)} className="text-charcoal hover:text-clay font-medium py-2">Atsiliepimai</a>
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
