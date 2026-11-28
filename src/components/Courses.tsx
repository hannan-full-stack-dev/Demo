import { Video, Building2, Check } from 'lucide-react';

export function Courses() {
  const courses = [
    {
      type: 'Online Course',
      icon: Video,
      color: 'blue',
      price: '2,500',
      originalPrice: '3,000',
      features: ['Live classes 3 days/week via Zoom', 'Recorded lesson access', 'Study materials provided', 'WhatsApp group support', 'Monthly tests & assessment', 'Certificate upon completion'],
      level: 'All HSK Levels 1–6',
    },
    {
      type: 'Offline Course',
      icon: Building2,
      color: 'red',
      price: '4,000',
      originalPrice: '5,000',
      features: ['Daily face-to-face classes', 'At our Chittagong academy', 'Personalized consultation', 'Small batch (max 10 students)', 'Practice partner system', 'Bonus: Chinese cultural club access'],
      level: 'All HSK Levels 1–6',
    },
  ];

  const courseLevels = [
    { level: 'HSK 1', desc: 'Beginner Chinese', onlineFee: '2,500', offlineFee: '4,000' },
    { level: 'HSK 2', desc: 'Basic Conversation', onlineFee: '2,500', offlineFee: '4,000' },
    { level: 'HSK 3', desc: 'Everyday Communication', onlineFee: '3,000', offlineFee: '4,500' },
    { level: 'HSK 4', desc: 'Business Chinese', onlineFee: '3,500', offlineFee: '5,000' },
    { level: 'HSK 5', desc: 'Advanced Level', onlineFee: '4,000', offlineFee: '5,500' },
    { level: 'HSK 6', desc: 'Proficiency', onlineFee: '4,500', offlineFee: '6,000' },
  ];

  return (
    <section id="courses" className="py-16 sm:py-20 md:py-28 bg-academy-cream ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-academy-red font-semibold text-xs sm:text-sm uppercase tracking-wider">Our Courses</span>
          <h2 className="section-title text-academy-navy mt-3">
            Choose the <span className="text-academy-red">Right Course</span> For You
          </h2>
          <p className="section-subtitle mt-4 ">
            Online or Offline — flexible learning that fits your schedule
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {courses.map((course, idx) => (
            <div key={idx} className="card relative overflow-hidden flex flex-col">
              {/* Type Badge */}
              <div className={`absolute top-0 right-0 ${idx === 0 ? 'bg-blue-500' : 'bg-academy-red'} text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-bl-xl font-semibold text-xs sm:text-sm`}>
                {course.type}
              </div>

              <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6 mt-4">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${idx === 0 ? 'bg-blue-100' : 'bg-academy-red/10'}`}>
                  <course.icon size={24} className="sm:w-7 sm:h-7 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-base sm:text-xl text-academy-navy truncate">{course.type}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 ">{course.level}</p>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1.5 sm:gap-2 mb-5 sm:mb-6">
                <span className="text-2xl sm:text-3xl font-bold text-academy-navy ">{course.price}৳</span>
                <span className="text-gray-400 line-through text-sm">/{course.originalPrice}৳</span>
                <span className="text-xs sm:text-sm text-gray-500 ml-auto sm:ml-0">/month</span>
              </div>

              {/* Features */}
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8 flex-grow">
                {course.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2 sm:gap-3">
                    <Check size={14} className="w-3.5 h-3.5 text-academy-red mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 text-xs sm:text-sm leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA — fixed width button with proper centering */}
              <div className="pt-2">
                <a href="#contact" className={`flex w-full items-center justify-center text-center py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                  idx === 0
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-academy-red text-white hover:bg-academy-redHover'
                } cursor-pointer`}
                >
                  Enroll Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* HSK Level Table */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-sm">
          <h3 className="font-bold text-lg sm:text-xl text-academy-navy mb-5 sm:mb-6 text-center">Fee Structure by HSK Level</h3>
          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[480px] sm:min-w-0">
              <thead>
                <tr className="border-b-2 border-academy-navy ">
                  <th className="text-left py-2.5 sm:py-3 px-3 sm:px-4 text-academy-navy font-semibold text-xs sm:text-sm">Level</th>
                  <th className="text-left py-2.5 sm:py-3 px-3 sm:px-4 text-academy-navy font-semibold text-xs sm:text-sm">Description</th>
                  <th className="text-right py-2.5 sm:py-3 px-3 sm:px-4 text-academy-navy font-semibold text-xs sm:text-sm">Online Fee</th>
                  <th className="text-right py-2.5 sm:py-3 px-3 sm:px-4 text-academy-navy font-semibold text-xs sm:text-sm">Offline Fee</th>
                </tr>
              </thead>
              <tbody>
                {courseLevels.map((level, idx) => (
                  <tr key={idx} className="border-b hover:bg-academy-cream transition-colors">
                    <td className="py-2.5 sm:py-3 px-3 sm:px-4">
                      <span className="bg-academy-red text-white px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap">
                        {level.level}
                      </span>
                    </td>
                    <td className="py-2.5 sm:py-3 px-3 sm:px-4 text-gray-600 text-xs sm:text-sm">{level.desc}</td>
                    <td className="py-2.5 sm:py-3 px-3 sm:px-4 text-right font-semibold text-academy-navy text-xs sm:text-sm">{level.onlineFee}৳</td>
                    <td className="py-2.5 sm:py-3 px-3 sm:px-4 text-right font-semibold text-academy-red text-xs sm:text-sm">{level.offlineFee}৳</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
