import { ArrowRight, Clock, User } from 'lucide-react';

const blogPosts = [
  { id: 1, title: 'What is HSK 1? – Complete Guide', excerpt: 'Understand everything about the HSK 1 examination — how to pass it and why it is the first step in learning Chinese.', category: 'HSK Guide', date: 'Nov 15, 2024', readTime: '5 min', author: 'Lt. Col. Shahadat' },
  { id: 2, title: 'Chinese Cultural Etiquette', excerpt: 'Learn the various ways to show respect in China and understand the rules of conduct for every situation.', category: 'Cultural Knowledge', date: 'Nov 10, 2024', readTime: '7 min', author: 'Lt. Col. Shahadat' },
  { id: 3, title: 'The Global Importance of Chinese', excerpt: 'Why is Chinese essential today? A detailed discussion on its impact in jobs, education, and business worldwide.', category: 'Essay', date: 'Nov 5, 2024', readTime: '4 min', author: 'Lt. Col. Shahadat' },
];

export function Blog() {
  return (
    <section id="blog" className="py-16 sm:py-20 md:py-28 bg-academy-cream ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-academy-red font-semibold text-xs sm:text-sm uppercase tracking-wider">Free Resources & Blog</span>
          <h2 className="section-title text-academy-navy mt-3">
            Useful Knowledge for <span className="text-academy-red">Learning Chinese</span>
          </h2>
          <p className="section-subtitle mt-4 ">
            Learn about Chinese language and culture completely free from our blog
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="card cursor-pointer group flex flex-col">
              {/* Thumbnail — responsive aspect ratio */}
              <div className="aspect-video sm:aspect-[4/3] bg-gradient-to-br from-academy-navy to-academy-red/30 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <span className="text-6xl sm:text-7xl md:text-8xl font-bold text-white select-none">文</span>
                </div>
                <div className="relative z-10 text-white text-center px-4">
                  <span className="bg-academy-gold text-academy-navy text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500 mb-2.5 sm:mb-3 flex-wrap">
                <span className="flex items-center gap-1"><User size={12} />{post.author}</span>
                <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
              </div>

              <h3 className="font-bold text-base sm:text-xl text-academy-navy mb-2 group-hover:text-academy-red transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">{post.excerpt}</p>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-gray-400">{post.date}</span>
                <span className="inline-flex items-center gap-1 text-academy-red font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer flex-shrink-0">
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <a href="#" className="btn-secondary text-sm sm:text-base">
            View All Blog Posts
          </a>
        </div>
      </div>
    </section>
  );
}
