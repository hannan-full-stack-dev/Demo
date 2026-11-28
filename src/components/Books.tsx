import { BookOpen, ShoppingCart } from 'lucide-react';

const books = [
  { id: 1, title: 'Chinese Alphabet Primer', subtitle: 'First Steps', price: '350', category: 'For Beginners' },
  { id: 2, title: 'Essential Characters', subtitle: 'Foundational Concepts', price: '450', category: 'Intermediate' },
  { id: 3, title: 'Hundred Yards Forward', subtitle: 'Advanced Lessons', price: '500', category: 'Advanced' },
  { id: 4, title: 'Confidence', subtitle: 'Practical Chinese', price: '400', category: 'For Business People' },
  { id: 5, title: 'Dialogue', subtitle: 'Chittagong Chinese', price: '380', category: 'Regional' },
  { id: 6, title: 'History', subtitle: 'Chinese Culture', price: '520', category: 'Cultural' },
];

export function Books() {
  return (
    <section id="books" className="py-16 sm:py-20 md:py-28 bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-academy-red font-semibold text-xs sm:text-sm uppercase tracking-wider">Our Books</span>
          <h2 className="section-title text-academy-navy mt-3">
            The Best <span className="text-academy-red">Chinese Learning Books</span>
          </h2>
          <p className="section-subtitle mt-4 ">
            Our 6 authored books guide you from the very first step to advanced proficiency
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {books.map((book) => (
            <div key={book.id} className="card group cursor-pointer flex flex-col">
              {/* Book Cover — responsive aspect ratio */}
              <div className="aspect-[3/4] sm:aspect-[3/4] bg-gradient-to-br from-academy-cream to-academy-gold/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative p-4">
                {/* Book Cover Design */}
                <div className="text-center w-full">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-academy-red rounded-lg mx-auto mb-3 sm:mb-4 flex items-center justify-center flex-shrink-0">
                    <BookOpen size={24} className="sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-base sm:text-xl text-academy-navy mb-1 leading-tight px-2">{book.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 px-2">{book.subtitle}</p>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-academy-gold text-academy-navy text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full whitespace-nowrap">
                  {book.category}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 mt-auto pt-2">
                <div className="min-w-0">
                  <p className="text-xl sm:text-2xl font-bold text-academy-navy ">{book.price}৳</p>
                  <p className="text-xs sm:text-sm text-gray-500 ">Hardcopy</p>
                </div>
                <button className="btn-primary text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                  <ShoppingCart size={16} className="w-4 h-4 shrink-0" />
                  Order
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-12">
          <p className="text-gray-600 text-sm sm:text-base mb-4">Contact us for the complete book catalog</p>
          <a href="https://wa.me/880XXXXXXXXXX" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-academy-red font-semibold hover:underline cursor-pointer text-sm sm:text-base">
            Inquire on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
