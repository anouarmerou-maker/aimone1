import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, Shield, CreditCard, MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import Testimonials from '@/components/Testimonials';
import SpecialOffers from '@/components/SpecialOffers';
import { products } from '@/data/products';

const HomePage = () => {
  const featuredProducts = products.filter(p => p.category === 'Our Brand').slice(0, 4);

  const keyFeatures = [
    {
      icon: Truck,
      title: "Fast Local Delivery",
      description: "Same-day delivery in Doha"
    },
    {
      icon: Shield,
      title: "100% Authenticity",
      description: "Guaranteed genuine products"
    },
    {
      icon: CreditCard,
      title: "Secure Payments",
      description: "Apple Pay & MyFatoorah"
    },
    {
      icon: MessageCircle,
      title: "VIP Support",
      description: "24/7 WhatsApp assistance"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Aim One Trading - Qatar's Premier Luxury Marketplace</title>
        <meta name="description" content="Discover authentic luxury products with fast delivery in Qatar. Shop electronics, lifestyle accessories, home goods, and our exclusive pearl collection." />
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1656042744506-1d3c6e2b013e?w=1920&q=80"
              alt="Luxury Store"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/90 via-[#001F3F]/70 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto px-4 py-20">
            <div className="max-w-3xl">
              <motion.img
                src="https://drive.google.com/file/d/19YAgcrsRBbuCPn0LVOLorxF5xe9XShQb/view?usp=share_link"
                alt="Aim One Trading Logo"
                className="h-10 md:h-14 object-contain mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              />
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              >
                Aim One Trading
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-2xl md:text-3xl text-[#D4AF37] mb-4"
              >
                Qatar's Premier Luxury Marketplace
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-gray-200 mb-8"
              >
                Experience the finest selection of authentic luxury products with exceptional service and fast local delivery.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/products">
                  <Button className="bg-[#D4AF37] hover:bg-[#C4A037] text-[#001F3F] px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl">
                    Shop Now
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/category/Our Brand">
                  <Button className="bg-white/10 hover:bg-white/20 text-white border-2 border-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 backdrop-blur-sm">
                    Our Brand Collection
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
          >
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2" />
            </div>
          </motion.div>
        </section>

        {/* Key Features Banner */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {keyFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg text-center transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
                    <feature.icon className="text-[#D4AF37]" size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#001F3F] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Collection */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] mb-4">
                Our Brand - Pearl Collection
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Handcrafted luxury pieces adorned with genuine pearls, exclusively designed for discerning customers
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mt-12"
            >
              <Link to="/category/Our Brand">
                <Button className="bg-[#001F3F] hover:bg-[#D4AF37] text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300">
                  View Full Collection
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Special Offers */}
        <SpecialOffers />

        {/* Testimonials */}
        <Testimonials />

        {/* CTA Section */}
        <section className="py-20 bg-[#001F3F]">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Experience Luxury?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied customers across Qatar and discover authentic luxury products with exceptional service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/products">
                  <Button className="bg-[#D4AF37] hover:bg-[#C4A037] text-[#001F3F] px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 shadow-xl">
                    Start Shopping
                  </Button>
                </Link>
                <a href="https://wa.me/97450000000" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-[#25D366] hover:bg-[#20BA5A] text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300">
                    <MessageCircle className="mr-2" size={20} />
                    Chat with Us
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;