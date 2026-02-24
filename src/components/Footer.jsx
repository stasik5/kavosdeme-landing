import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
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
              <a href="#testimonials" className="block text-ivory/60 hover:text-clay transition-colors">Atsiliepimai</a>
              <a href="#philosophy" className="block text-ivory/60 hover:text-clay transition-colors">Filosofija</a>
              <a href="#protocol" className="block text-ivory/60 hover:text-clay transition-colors">Procesas</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-ivory mb-4">Kontaktai</h4>
            <div className="space-y-4">
              <a href="tel:+37061458748" className="flex items-center gap-3 text-ivory/60 hover:text-clay transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+370 614 58 748</span>
              </a>
              <div className="flex items-center gap-3 text-ivory/60">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Vilnius, Lietuva</span>
              </div>
              <div className="flex items-center gap-3 text-ivory/60">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>I-V 8:00-18:00</span>
              </div>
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
