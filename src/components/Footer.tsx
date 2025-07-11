
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-luxury-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center">
                <span className="text-luxury-charcoal font-playfair font-bold text-lg">A</span>
              </div>
              <span className="font-playfair text-2xl font-semibold">
                L'Atelier
              </span>
            </div>
            <p className="font-inter text-gray-300 leading-relaxed">
              L'art de la gastronomie française dans un cadre d'exception. 
              Deux étoiles Michelin depuis 1995.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold mb-4 text-luxury-gold">
              Contact
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin size={16} className="mr-3 text-luxury-gold" />
                <span className="font-inter text-sm">
                  15 Rue de la Paix, 75001 Paris
                </span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone size={16} className="mr-3 text-luxury-gold" />
                <span className="font-inter text-sm">
                  +33 1 42 86 87 88
                </span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail size={16} className="mr-3 text-luxury-gold" />
                <span className="font-inter text-sm">
                  contact@atelier-gastronomique.fr
                </span>
              </div>
            </div>
          </motion.div>

          {/* Horaires */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold mb-4 text-luxury-gold">
              Horaires
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Clock size={16} className="mr-3 text-luxury-gold" />
                <div className="font-inter text-sm">
                  <div>Mardi - Samedi</div>
                  <div>19h00 - 23h00</div>
                </div>
              </div>
              <div className="font-inter text-sm text-gray-400">
                Fermé Dimanche & Lundi
              </div>
            </div>
          </motion.div>

          {/* Réservation & Social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold mb-4 text-luxury-gold">
              Réservation
            </h3>
            <Button 
              asChild
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-6 py-3 rounded-full mb-6 w-full transition-all duration-300 hover:scale-105"
            >
              <Link to="/reservation">Réserver en ligne</Link>
            </Button>
            
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center text-luxury-charcoal hover:bg-luxury-gold-light transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center text-luxury-charcoal hover:bg-luxury-gold-light transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Google Map Embed */}
        <motion.div
          className="mb-8 rounded-2xl overflow-hidden luxury-shadow"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2743444325157!2d2.3301696!3d48.8698679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2s15%20Rue%20de%20la%20Paix%2C%2075001%20Paris!5e0!3m2!1sen!2sfr!4v1635789456789!5m2!1sen!2sfr"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="font-inter text-gray-400 text-sm">
            © 2024 L'Atelier Gastronomique. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
