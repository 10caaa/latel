
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Accueil", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "À Propos", path: "/about" },
    { name: "Réservation", path: "/reservation" },
    { name: "Mon Compte", path: "/account" }
  ];

  return (
    <motion.nav 
      className="fixed top-0 w-full z-50 glass-effect border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center">
              <span className="text-luxury-charcoal font-playfair font-bold text-lg">A</span>
            </div>
            <span className="font-playfair text-2xl font-semibold text-foreground">
              L'Atelier
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-inter font-medium transition-colors hover:text-luxury-gold ${
                  location.pathname === item.path 
                    ? "text-luxury-gold" 
                    : "text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button 
              asChild
              variant="outline"
              size="sm"
              className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal font-inter font-medium px-4 py-2 rounded-full transition-all duration-300"
            >
              <Link to="/dashboard">Dashboard</Link>
            </Button>
            <Button 
              asChild
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-6 py-2 rounded-full transition-all duration-300 hover:scale-105"
            >
              <Link to="/reservation">Réserver</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            className="md:hidden py-6 border-t border-white/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`font-inter font-medium transition-colors hover:text-luxury-gold ${
                    location.pathname === item.path 
                      ? "text-luxury-gold" 
                      : "text-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button 
                asChild
                variant="outline"
                size="sm"
                className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal font-inter font-medium px-4 py-3 rounded-full w-fit"
              >
                <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                  Dashboard
                </Link>
              </Button>
              <Button 
                asChild
                className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-6 py-3 rounded-full w-fit"
              >
                <Link to="/reservation" onClick={() => setIsOpen(false)}>
                  Réserver
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;
