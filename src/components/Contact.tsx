import { useState } from 'react';
import { Phone, MapPin, MessageCircle, Send, ArrowRight } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', course: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-academy-red font-semibold text-xs sm:text-sm uppercase tracking-wider">Contact</span>
          <h2 className="section-title text-academy-navy mt-3">
            Get In <span className="text-academy-red">Touch</span>
          </h2>
          <p className="section-subtitle mt-4 ">
            Reach out with any questions or to register for a course
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          {/* Contact Form */}
          <div className="bg-academy-cream rounded-2xl p-5 sm:p-6 md:p-8">
            <h3 className="font-bold text-lg sm:text-2xl text-academy-navy mb-5 sm:mb-6">Registration / Contact Form</h3>

            {submitted ? (
              <div className="bg-green-100 border border-green-200 text-green-700 px-4 sm:px-6 py-3 sm:py-4 rounded-lg text-center text-sm sm:text-base">
                ✅ Thank you! We will contact you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Your Name *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm sm:text-base focus:border-academy-red focus:ring-2 focus:ring-academy-red/20 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Phone Number *</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+880 1XXX-XXXXXX" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm sm:text-base focus:border-academy-red focus:ring-2 focus:ring-academy-red/20 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Email (Optional)</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="example@email.com" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm sm:text-base focus:border-academy-red focus:ring-2 focus:ring-academy-red/20 outline-none transition-all" />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Select Course *</label>
                  <select name="course" required value={formData.course} onChange={handleChange} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm sm:text-base focus:border-academy-red focus:ring-2 focus:ring-academy-red/20 outline-none transition-all">
                    <option value="">— Select a course —</option>
                    <option value="online-hsk1">Online HSK 1</option>
                    <option value="online-hsk2">Online HSK 2</option>
                    <option value="online-hsk3">Online HSK 3</option>
                    <option value="offline-hsk1">Offline HSK 1</option>
                    <option value="offline-hsk2">Offline HSK 2</option>
                    <option value="offline-hsk3">Offline HSK 3</option>
                    <option value="business">Business Chinese (Online/Offline)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Your Message (Optional)</label>
                  <textarea name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Write your question or special information..." className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm sm:text-base focus:border-academy-red focus:ring-2 focus:ring-academy-red/20 outline-none transition-all resize-none" />
                </div>

                <button type="submit" className="w-full btn-primary text-sm sm:text-base" style={{ padding: '14px 24px' }}>
                  <Send size={18} />
                  Submit Form
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <a href="https://wa.me/880XXXXXXXXXX" target="_blank" rel="noreferrer" className="card flex flex-col items-center text-center gap-2 sm:gap-3 hover:bg-green-50 hover:border-green-200 transition-colors cursor-pointer p-4 sm:p-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={24} className="sm:w-7 sm:h-7 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-academy-navy text-sm sm:text-base">WhatsApp</p>
                  <p className="text-xs text-gray-500 ">Send a direct message</p>
                </div>
              </a>
              <a href="tel:+8801XXXXXXXXX" className="card flex flex-col items-center text-center gap-2 sm:gap-3 hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer p-4 sm:p-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="sm:w-7 sm:h-7 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-academy-navy text-sm sm:text-base">Call Us</p>
                  <p className="text-xs text-gray-500 ">+880 1XXX-XXXXXX</p>
                </div>
              </a>
            </div>

            {/* Location */}
            <div className="bg-academy-cream rounded-2xl p-4 sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-academy-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="sm:w-6 sm:h-6 text-academy-red" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-academy-navy text-base sm:text-lg mb-1">Academy Address</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Chong Mong Chinese Academy<br />
                    Chittagong, Bangladesh
                  </p>
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="mt-2 sm:mt-3 inline-flex items-center gap-1 text-academy-red text-xs sm:text-sm font-semibold hover:underline cursor-pointer">
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-academy-navy rounded-2xl p-4 sm:p-6 text-white">
              <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Office Hours</h4>
              <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Sun – Wed</span>
                  <span>10 AM – 9 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Thursday</span>
                  <span>10 AM – 8 PM</span>
                </div>
                <div className="flex justify-between text-academy-gold">
                  <span>Friday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a href="https://wa.me/880XXXXXXXXXX" target="_blank" rel="noreferrer" className="block w-full bg-green-500 hover:bg-green-600 text-white rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4 transition-colors cursor-pointer">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle size={20} className="sm:w-7 sm:h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm sm:text-base truncate">Message on WhatsApp</p>
                <p className="text-xs sm:text-sm text-white/80">Get a fast reply via WhatsApp</p>
              </div>
              <ArrowRight size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
