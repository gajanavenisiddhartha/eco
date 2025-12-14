import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ShoppingCart, X, Plus, Minus } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

import decorativeWallArtImage from '../assets/decorative_wall_art.png';

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  const products: Product[] = [
    {
      id: 1,
      name: "Eco Planter Set",
      category: "Planters",
      price: 299,
      image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop",
      description: "Beautiful planters made from recycled plastic. Perfect for indoor and outdoor use. Each set includes 3 planters of varying sizes."
    },
    {
      id: 2,
      name: "Recycled Pavers",
      category: "Pavers",
      price: 45,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      description: "Durable pavers made from recycled plastic waste. Weather-resistant and eco-friendly. Price per piece."
    },
    {
      id: 3,
      name: "Organic Compost",
      category: "Compost",
      price: 199,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
      description: "Premium organic compost made from food waste. Rich in nutrients, perfect for gardens. 5kg bag."
    },
    {
      id: 4,
      name: "Recycled Notebook Set",
      category: "Stationery",
      price: 149,
      image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=400&fit=crop",
      description: "Eco-friendly notebooks made from recycled paper. Set of 3 notebooks with different sizes."
    },
    {
      id: 5,
      name: "Decorative Wall Art",
      category: "Art",
      price: 599,
      image: decorativeWallArtImage,
      description: "Unique wall art pieces crafted from upcycled materials. Each piece is one-of-a-kind."
    },
    {
      id: 6,
      name: "Pen Holder",
      category: "Stationery",
      price: 89,
      image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=400&fit=crop",
      description: "Stylish pen holder made from recycled plastic. Perfect for desk organization."
    }
  ];

  const handleAddToCart = () => {
    // Frontend-only cart action placeholder
    alert(`Added ${quantity} x ${selectedProduct?.name} to cart!`);
    setSelectedProduct(null);
    setQuantity(1);
  };

  return (
    <section id="products" className="section-padding" ref={ref}>
      <div className="container-max mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Shop Sustainable Products
          </h2>
          <p className="text-lg text-muted-foreground">
            Every product in our store is made from recycled materials. Support the circular economy with your purchase.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:shadow-large transition-all duration-300"
              onClick={() => setSelectedProduct(product)}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="font-display text-lg font-bold text-foreground mt-2 mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-primary">₹{product.price}</p>
                  <button className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <a href="#" className="btn-outline inline-flex items-center gap-2">
            View All Products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-card max-w-lg w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image */}
            <div className="aspect-video overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">
                {selectedProduct.category}
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground mt-2 mb-4">
                {selectedProduct.name}
              </h3>
              <p className="text-muted-foreground mb-6">
                {selectedProduct.description}
              </p>

              <div className="flex items-center justify-between mb-6">
                <p className="text-3xl font-bold text-primary">₹{selectedProduct.price}</p>

                {/* Quantity Selector */}
                <div className="flex items-center gap-3 bg-muted rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-lg hover:bg-card transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 rounded-lg hover:bg-card transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="btn-accent w-full flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Products;
