import { Video } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-academy-navy via-academy-navyLight to-academy-red/20 " />

      {/* Decorative Elements — hidden on small screens to avoid clutter */}
      <div className="hidden sm:block absolute top-16 right-8 w-48 h-48 bg-academy-gold/10 rounded-full blur-3xl" />
      <div className="hidden sm:block absolute bottom-16 left-8 w-72 h-72 bg-academy-red/10 rounded-full blur-3xl" />

      {/* Chinese Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-xs sm:text-sm mb-5 sm:mb-6">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-academy-gold rounded-full animate-pulse flex-shrink-0" />
              Bangladesh's Premier Chinese Academy
            </div>

            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4 sm:mb-6">
              Learn Chinese Language
              <span className="text-academy-gold block mt-1 sm:mt-2">From Experienced &amp; Certified Instructors</span>
            </h1>

            <p className="text-base sm:text-lg text-white/80 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Chong Mong Chinese Academy — Where every student receives personalized attention and guaranteed success in HSK examinations.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <a href="#courses" className="btn-primary text-sm sm:text-base">
                Start Your Course
                <Video size={18} />
              </a>
              <a href="#about" className="btn-secondary text-sm sm:text-base border-white text-white hover:bg-white hover:text-academy-navy">
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2 mb-1">
                  <Video size={16} className="sm:w-[18px] sm:h-[18px] text-academy-gold flex-shrink-0" />
                  <span className="text-xl sm:text-2xl font-bold text-white">500+</span>
                </div>
                <span className="text-white/60 text-xs sm:text-sm">Students</span>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2 mb-1">
                  <span className="text-base sm:text-xl flex-shrink-0">🏅</span>
                  <span className="text-xl sm:text-2xl font-bold text-white">15+</span>
                </div>
                <span className="text-white/60 text-xs sm:text-sm">Years Exp.</span>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2 mb-1">
                  <span className="text-base sm:text-xl flex-shrink-0">📚</span>
                  <span className="text-xl sm:text-2xl font-bold text-white">98%</span>
                </div>
                <span className="text-white/60 text-xs sm:text-sm">HSK Pass Rate</span>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Card */}
          <div className="order-2 lg:order-last">
            {/* Mobile/Tablet version — shown below content on small screens */}
            <div className="lg:hidden mb-8 relative overflow-hidden rounded-2xl">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/20">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl mx-auto mb-4 sm:mb-6 overflow-hidden ring-2 ring-academy-gold/50 shadow-xl">
                  <img src="/lt-col-photo.jpg" alt="LT. COL. MD. SHAHADAT HOSSAIN" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-white font-bold text-lg sm:text-xl text-center mb-1 break-words">
                  LT. COL. MD. SHAHADAT HOSSAIN
                </h2>
                <p className="text-academy-gold text-center text-xs sm:text-sm mb-4">PSC (Retd.) • MBA • MDS (Chinese)</p>

                <div className="space-y-2">
                  {[
                    'Adjunct Professor of Chinese',
                    'Graduate in Chinese Language',
                    'HSK Examiner & Trainer',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/80 text-xs sm:text-sm">
                      <span className="w-1.5 h-1.5 bg-academy-gold rounded-full flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href="https://www.linkedin.com/in/adjunct-prof-lt-col-md-shahadat-hossain-psc-retd-mba-mds-graduate-in-chinese-47913a19/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 w-full btn-gold justify-center text-sm"
                >
                  View LinkedIn Profile
                </a>
              </div>

              {/* Floating Badge */}
              <div className="absolute top-3 right-3 z-10 bg-academy-gold text-academy-navy px-3 py-1.5 rounded-lg font-bold text-xs shadow-lg whitespace-nowrap">
                🇨🇳 15+ Years
              </div>
            </div>

            {/* Desktop version — hidden on mobile/tablet */}
            <div className="hidden lg:block relative">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="w-32 h-32 rounded-2xl mx-auto mb-6 overflow-hidden ring-2 ring-academy-gold/50 shadow-xl">
                  <img src="/lt-col-photo.jpg" alt="LT. COL. MD. SHAHADAT HOSSAIN" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-white font-bold text-2xl text-center mb-2">
                  LT. COL. MD. SHAHADAT HOSSAIN
                </h2>
                <p className="text-academy-gold text-center mb-4">PSC (Retd.) • MBA • MDS (Chinese)</p>

                <div className="space-y-2">
                  {[
                    'Adjunct Professor of Chinese',
                    'Graduate in Chinese Language',
                    'HSK Examiner & Trainer',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/80 text-sm">
                      <span className="w-2 h-2 bg-academy-gold rounded-full flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href="https://www.linkedin.com/in/adjunct-prof-lt-col-md-shahadat-hossain-psc-retd-mba-mds-graduate-in-chinese-47913a19/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full btn-gold justify-center"
                >
                  View LinkedIn Profile
                </a>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 z-10 bg-academy-gold text-academy-navy px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                🇨🇳 15+ Years
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden xs:block">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center pt-1.5 sm:pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
