import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Fatima Al-Kuwari",
      review: "Absolutely stunning quality! The pearl handbag exceeded my expectations. Fast delivery in Doha and excellent customer service.",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Fatima+Al-Kuwari&background=D4AF37&color=001F3F"
    },
    {
      id: 2,
      name: "Mohammed Al-Thani",
      review: "Best shopping experience in Qatar! The products are authentic and the WhatsApp support is incredibly helpful.",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Mohammed+Al-Thani&background=D4AF37&color=001F3F"
    },
    {
      id: 3,
      name: "Layla Hassan",
      review: "I purchased a pearl watch and it's absolutely gorgeous. The craftsmanship is exceptional. Highly recommend!",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Layla+Hassan&background=D4AF37&color=001F3F"
    },
    {
      id: 4,
      name: "Ahmad Al-Mannai",
      review: "Premium quality products with excellent service. The delivery was fast and the packaging was luxurious.",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Ahmad+Al-Mannai&background=D4AF37&color=001F3F"
    }
  ];

  return (
    <section className="py-20 bg-[#001F3F]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-300 text-lg">
            Trusted by luxury shoppers across Qatar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(212, 175, 55, 0.3)' }}
              className="bg-white rounded-xl p-6 shadow-lg transition-all duration-300"
            >
              <Quote className="text-[#D4AF37] mb-4" size={32} />
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic">
                "{testimonial.review}"
              </p>

              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-3"
                />
                <div>
                  <p className="font-semibold text-[#001F3F]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;