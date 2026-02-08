import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { Button } from '@/components/ui/button';

const CategoryPage = () => {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState('default');

  const categoryInfo = categories.find(c => c.id === category || c.name === category);
  
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(p => p.category === category);

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return sorted;
  }, [category, sortBy]);

  return (
    <>
      <Helmet>
        <title>{category} - Aim One Trading</title>
        <meta name="description" content={categoryInfo?.description || `Browse our ${category} collection`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-[#001F3F] text-white py-16">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center text-sm mb-6 text-gray-300"
            >
              <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <ChevronRight size={16} className="mx-2" />
              <Link to="/products" className="hover:text-[#D4AF37] transition-colors">
                Products
              </Link>
              <ChevronRight size={16} className="mx-2" />
              <span className="text-white">{category}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              {category}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 text-lg max-w-2xl"
            >
              {categoryInfo?.description || `Explore our ${category} collection`}
            </motion.p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
          >
            <p className="text-gray-600">
              Showing <span className="font-semibold text-[#001F3F]">{filteredAndSortedProducts.length}</span> products
            </p>

            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-gray-900 bg-white"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </motion.div>

          {/* Products Grid */}
          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredAndSortedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 text-lg mb-4">No products found in this category</p>
              <Link to="/products">
                <Button className="bg-[#001F3F] hover:bg-[#D4AF37] text-white">
                  Browse All Products
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default CategoryPage;