
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu-preview');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <motion.h1 
          className="font-playfair text-5xl md:text-7xl font-bold mb-6 text-shadow-luxury"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          L'Art de la
          <span className="block text-luxury-gold">Gastronomie</span>
        </motion.h1>
        
        <motion.p 
          className="font-inter text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Une expérience culinaire d'exception où chaque plat raconte une histoire
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <Button 
            asChild
            size="lg"
            className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 luxury-shadow"
          >
            <Link to="/reservation">Réserver une Table</Link>
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            onClick={scrollToMenu}
            className="border-2 border-white text-white hover:bg-white hover:text-luxury-charcoal font-inter font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105"
          >
            Découvrir la Carte
          </Button>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        onClick={scrollToMenu}
      >
        <div className="flex flex-col items-center text-white">
          <span className="font-inter text-sm mb-2">Découvrez</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
