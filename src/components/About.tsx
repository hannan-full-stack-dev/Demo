import { GraduationCap, Target, Heart, Shield } from 'lucide-react';

export function About() {
  const features = [
    { icon: GraduationCap, title: 'Certified Instructor', desc: 'Learn under a former military officer with MDS degree from China — disciplined, professional, and authentic.' },
    { icon: Target, title: 'HSK Focused', desc: 'Complete training and exam preparation for all HSK levels from 1 to 6, designed to guarantee your success.' },
    { icon: Heart, title: 'Personal Attention', desc: 'Small batch sizes ensure every student gets equal opportunity, individual feedback, and consistent progress tracking.' },
    { icon: Shield, title: 'Practical Knowledge', desc: 'Beyond language theory, you will learn real-world Chinese culture, expressions, and business etiquette you can use immediately.' },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-academy-red font-semibold text-xs sm:text-sm uppercase tracking-wider">About Us</span>
          <h2 className="section-title text-academy-navy mt-3">
            Why Choose <span className="text-academy-red">Chong Mong</span> Chinese Academy?
          </h2>
          <p className="section-subtitle mt-4 ">
            Learn Mandarin from an experienced, certified instructor using modern teaching methods
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 items-center mb-12 sm:mb-16">
          {/* Image/Visual Side */}
          <div className="relative">
            <div className="bg-gradient-to-br from-academy-cream to-academy-gold/20 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              {/* Decorative Chinese Character — scaled down on mobile */}
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 text-5xl sm:text-8xl font-bold text-academy-red/10 select-none pointer-events-none">
                学
              </div>

              <div className="relative z-10">
                {/* Accent Box — responsive height using aspect-ratio-like approach */}
                <div className="w-full rounded-xl flex items-center justify-center mb-5 sm:mb-6" style={{ minHeight: '160px', background: 'var(--academy-navy)' }}>
                  <span className="text-white text-4xl sm:text-5xl md:text-6xl font-bold">中文</span>
                </div>

                <blockquote className="text-academy-navy italic text-sm sm:text-lg leading-relaxed border-l-4 border-academy-gold pl-3 sm:pl-4 mb-5 sm:mb-6">
                  "Learning a language means discovering a new world. We don't just teach language — we present culture and mindset."
                </blockquote>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-academy-red/30 flex-shrink-0">
                    <img src="/lt-col-photo.jpg" alt="LT. COL. MD. SHAHADAT HOSSAIN" className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-academy-navy text-sm sm:text-base truncate">LT. COL. MD. SHAHADAT HOSSAIN</p>
                    <p className="text-xs sm:text-sm text-gray-500 ">Founder & Head Instructor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Side */}
          <div className="space-y-4 sm:space-y-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-academy-cream transition-colors duration-200">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-academy-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon size={20} className="sm:w-6 sm:h-6 text-academy-red" />
                </div>
                <div>
                  <h3 className="font-semibold text-academy-navy text-base sm:text-lg mb-0.5 sm:mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Qualifications */}
        <div className="bg-academy-navy rounded-2xl p-6 sm:p-8 md:p-12">
          <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl mb-5 sm:mb-6 text-center">Founder&apos;s Qualifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'Foreign Language', sublabel: 'MDS (Chinese)' },
              { label: 'Business Management', sublabel: 'MBA' },
              { label: 'Retired Officer', sublabel: 'Lt. Colonel' },
              { label: 'Civil Service', sublabel: 'PSC (Bangladesh)' },
            ].map((qual, idx) => (
              <div key={idx} className="text-center p-3 sm:p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-academy-gold/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default">
                <p className="text-academy-gold font-bold text-base sm:text-xl mb-1">{qual.label}</p>
                <p className="text-white/70 text-xs sm:text-sm">{qual.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
