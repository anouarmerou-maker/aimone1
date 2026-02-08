import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Minus, Plus, ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ui/use-toast';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
const ProductDetail = () => {
  const {
    id
  } = useParams();
  const navigate = useNavigate();
  const {
    addToCart
  } = useCart();
  const {
    toast
  } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const product = products.find(p => p.id === parseInt(id));
  if (!product) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#001F3F] mb-4">Product not found</h2>
          <Link to="/products">
            <Button className="bg-[#001F3F] hover:bg-[#D4AF37] text-white">
              Back to Products
            </Button>
          </Link>
        </div>
      </div>;
  }
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const images = [product.image, product.image, product.image, product.image];
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  const handleAddToWishlist = () => {
    toast({
      title: "Added to Wishlist",
      description: `${product.name} has been added to your wishlist`
    });
  };
  return <>
      <Helmet>
        <title>{product.name} - Aim One Trading</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center text-sm mb-8 text-gray-600">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">
              Home
            </Link>
            <ChevronRight size={16} className="mx-2" />
            <Link to="/products" className="hover:text-[#D4AF37] transition-colors">
              Products
            </Link>
            <ChevronRight size={16} className="mx-2" />
            <Link to={`/category/${product.category}`} className="hover:text-[#D4AF37] transition-colors">
              {product.category}
            </Link>
            <ChevronRight size={16} className="mx-2" />
            <span className="text-[#001F3F]">{product.name}</span>
          </motion.div>

          {/* Product Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Images */}
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }}>
              <div className="bg-white rounded-xl overflow-hidden shadow-lg mb-4">
                <motion.img key={selectedImage} initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} transition={{
                duration: 0.3
              }} src={images[selectedImage]} alt={product.name} className="w-full h-[500px] object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, index) => <motion.button key={index} whileHover={{
                scale: 1.05
              }} onClick={() => setSelectedImage(index)} className={`bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 ${selectedImage === index ? 'ring-2 ring-[#D4AF37]' : ''}`}>
                    <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-24 object-cover" />
                  </motion.button>)}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }}>
              <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                {product.category}
              </p>
              <h1 className="text-4xl font-bold text-[#001F3F] mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} className={`${i < Math.floor(product.rating) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'}`} />)}
                </div>
                <span className="text-gray-600 ml-3">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#D4AF37]">
                  {product.price} <span className="text-2xl">QAR</span>
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Specifications */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-semibold text-[#001F3F] mb-4">
                  Specifications
                </h3>
                <ul className="space-y-2">
                  {product.specifications.map((spec, index) => <li key={index} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3" />
                      {spec}
                    </li>)}
                </ul>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-100 transition-colors">
                      <Minus size={20} />
                    </button>
                    <span className="px-6 py-3 font-semibold text-lg">
                      {quantity}
                    </span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-100 transition-colors">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} className="flex-1">
                  <Button onClick={handleAddToCart} className="w-full bg-[#001F3F] hover:bg-[#D4AF37] text-white py-6 text-lg font-semibold transition-all duration-300">
                    <ShoppingCart className="mr-2" size={20} />
                    Add to Cart
                  </Button>
                </motion.div>
                <motion.div whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }}>
                  <Button onClick={handleAddToWishlist} variant="outline" className="py-6 px-8 border-2 border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-white transition-all duration-300">
                    <Heart size={20} />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && <div>
              <motion.h2 initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="text-3xl font-bold text-[#001F3F] mb-8">
                Related Products
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((product, index) => <motion.div key={product.id} initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.4,
              delay: index * 0.1
            }}>
                    <ProductCard product={product} />
                  </motion.div>)}
              </div>
            </div>}
        </div>
      </div>
    </>;
};
export default ProductDetail;