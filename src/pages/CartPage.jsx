import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const deliveryFee = 30;
  const freeDeliveryThreshold = 1000;
  const total = getTotalPrice();
  const finalDeliveryFee = total >= freeDeliveryThreshold ? 0 : deliveryFee;

  return (
    <>
      <Helmet>
        <title>Shopping Cart - Aim One Trading</title>
        <meta name="description" content="Review your cart and proceed to checkout" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-[#001F3F] text-white py-16">
          <div className="container mx-auto px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Shopping Cart
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-300 text-lg"
            >
              {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
            </motion.p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {cart.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="p-6 border-b border-gray-200 last:border-b-0"
                      >
                        <div className="flex flex-col sm:flex-row gap-6">
                          {/* Image */}
                          <Link to={`/product/${item.id}`} className="flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full sm:w-32 h-32 object-cover rounded-lg"
                            />
                          </Link>

                          {/* Details */}
                          <div className="flex-1 flex flex-col">
                            <Link
                              to={`/product/${item.id}`}
                              className="text-lg font-semibold text-[#001F3F] hover:text-[#D4AF37] transition-colors mb-2"
                            >
                              {item.name}
                            </Link>
                            <p className="text-sm text-gray-500 mb-4">
                              {item.category}
                            </p>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                              {/* Quantity */}
                              <div className="flex items-center border-2 border-gray-300 rounded-lg w-fit">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="p-2 hover:bg-gray-100 transition-colors"
                                >
                                  <Minus size={16} />
                                </button>
                                <span className="px-4 py-2 font-semibold">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="p-2 hover:bg-gray-100 transition-colors"
                                >
                                  <Plus size={16} />
                                </button>
                              </div>

                              {/* Price */}
                              <div className="flex items-center justify-between sm:justify-end gap-4">
                                <span className="text-2xl font-bold text-[#D4AF37]">
                                  {item.price * item.quantity} QAR
                                </span>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                  <X size={24} />
                                </motion.button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Continue Shopping */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6"
                >
                  <Link to="/products">
                    <Button variant="outline" className="border-2 border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-white">
                      Continue Shopping
                    </Button>
                  </Link>
                </motion.div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-xl shadow-lg p-6 sticky top-24"
                >
                  <h2 className="text-2xl font-bold text-[#001F3F] mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-semibold">{total} QAR</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Delivery Fee</span>
                      <span className="font-semibold">
                        {finalDeliveryFee === 0 ? (
                          <span className="text-green-600">FREE</span>
                        ) : (
                          `${finalDeliveryFee} QAR`
                        )}
                      </span>
                    </div>
                    {total < freeDeliveryThreshold && (
                      <p className="text-sm text-gray-500">
                        Add {freeDeliveryThreshold - total} QAR more for free delivery
                      </p>
                    )}
                    <div className="border-t-2 border-gray-200 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-[#001F3F]">
                          Total
                        </span>
                        <span className="text-3xl font-bold text-[#D4AF37]">
                          {total + finalDeliveryFee} QAR
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link to="/checkout">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button className="w-full bg-[#001F3F] hover:bg-[#D4AF37] text-white py-6 text-lg font-semibold transition-all duration-300">
                        Proceed to Checkout
                        <ArrowRight className="ml-2" size={20} />
                      </Button>
                    </motion.div>
                  </Link>

                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-[#001F3F] mb-2">
                      We Accept:
                    </h3>
                    <div className="flex gap-3">
                      <div className="bg-white px-3 py-2 rounded border">
                        <span className="text-sm font-semibold">Apple Pay</span>
                      </div>
                      <div className="bg-white px-3 py-2 rounded border">
                        <span className="text-sm font-semibold">MyFatoorah</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <ShoppingBag className="mx-auto text-gray-400 mb-6" size={80} />
              <h2 className="text-3xl font-bold text-[#001F3F] mb-4">
                Your cart is empty
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Start shopping to add items to your cart
              </p>
              <Link to="/products">
                <Button className="bg-[#001F3F] hover:bg-[#D4AF37] text-white px-8 py-6 text-lg">
                  Start Shopping
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartPage;