import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Arif Hasan', role: 'IT Professional', content: 'Learning Chinese from Lt. Col. Sahib was the best decision of my life. I have now passed HSK 3!', rating: 5 },
  { name: 'Fatema Akter', role: 'Businesswoman', content: 'There is no better place to learn Business Chinese. The instruction follows strict military discipline with excellent results.', rating: 5 },
  { name: 'Tanvir Ahmed', role: 'Student', content: 'The online classes are excellent. Even though they are on Zoom, it feels just like attending a face-to-face class.', rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-academy-navy ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-academy-gold font-semibold text-xs sm:text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="section-title text-white mt-3">
            What Our <span className="text-academy-gold">Students Say</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 md:p-8 border border-white/10 flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="w-3.5 h-3.5 shrink-0 text-academy-gold fill-current" />
                ))}
              </div>

              <p className="text-white/90 leading-relaxed mb-6 flex-grow text-sm sm:text-base">&quot;{t.content}&quot;</p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-academy-red rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0">
                  {t.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm sm:text-base truncate">{t.name}</p>
                  <p className="text-white/60 text-xs sm:text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
