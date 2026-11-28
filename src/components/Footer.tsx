import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-academy-navy text-white pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-academy-red rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm sm:text-lg">CM</span>
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg">Chong Mong</h3>
                <p className="text-[10px] sm:text-xs text-white/60">Chinese Academy</p>
              </div>
            </div>
            <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
              The premier Chinese language academy in Chittagong, under the supervision of LT. COL. MD. SHAHADAT HOSSAIN — offering HSK courses and books.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-academy-red transition-colors cursor-pointer">
                  <Icon size={14} className="sm:w-4 sm:h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-academy-gold text-sm sm:text-base mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              {['Home', 'About', 'Courses', 'Books', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-white transition-colors cursor-pointer block py-0.5">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-bold text-academy-gold text-sm sm:text-base mb-3 sm:mb-4">Courses</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              {['HSK Level 1–2', 'HSK Level 3–4', 'HSK Level 5–6', 'Business Chinese', 'Chinese Cultural Club'].map((item) => (
                <li key={item}>
                  <span className="text-white/70 block py-0.5">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-academy-gold text-sm sm:text-base mb-3 sm:mb-4">Contact</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2 text-white/70">
                <MapPin size={14} className="sm:w-4 sm:h-4 text-academy-red mt-0.5 flex-shrink-0" />
                <span>Chittagong, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Phone size={14} className="sm:w-4 sm:h-4 text-academy-red flex-shrink-0" />
                <span>+880 1XXX-XXXXXX</span>
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Mail size={14} className="sm:w-4 sm:h-4 text-academy-red flex-shrink-0" />
                <span>info@chongmong.edu.bd</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm text-white/50">
          <p>© 2024 Chong Mong Chinese Academy. All rights reserved.</p>
          <p>LT. COL. MD. SHAHADAT HOSSAIN (PSC Retd.)</p>
        </div>
      </div>
    </footer>
  );
}
