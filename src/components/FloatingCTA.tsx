import { motion } from 'framer-motion';
import { Truck } from 'lucide-react';

const FloatingCTA = () => {
  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="md:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3 rounded-full gradient-accent text-accent-foreground font-semibold shadow-large animate-pulse-glow"
    >
      <Truck className="w-5 h-5" />
      <span className="text-sm">Request Pickup</span>
    </motion.a>
  );
};

export default FloatingCTA;
