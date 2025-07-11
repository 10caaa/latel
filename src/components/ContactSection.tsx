
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Adresse",
      content: "15 Rue de la Gastronomie\n75001 Paris, France"
    },
    {
      icon: Phone,
      title: "Téléphone",
      content: "+33 1 42 86 87 88"
    },
    {
      icon: Mail,
      title: "Email",
      content: "contact@atelier-restaurant.fr"
    },
    {
      icon: Clock,
      title: "Horaires",
      content: "Mar-Sam: 19h00 - 23h00\nFermé Dimanche & Lundi"
    }
  ];

  return (
    <section className="py-20 bg-luxury-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Nous Contacter
          </h2>
          <p className="font-inter text-lg text-gray-300 max-w-3xl mx-auto">
            Réservez votre table dès maintenant et laissez-vous emporter 
            par une expérience culinaire d'exception au cœur de Paris.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {contactInfo.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="text-luxury-charcoal" size={24} />
                  </div>
                  <div>
                    <h3 className="font-inter font-semibold text-white text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="font-inter text-gray-300 leading-relaxed whitespace-pre-line">
                      {item.content}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <Button
                asChild
                size="lg"
                className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105"
              >
                <Link to="/reservation">Réserver Maintenant</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden luxury-shadow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2050072145844!2d2.3414394156743503!3d48.86066660928752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis%2C%20France!5e0!3m2!1sen!2sus!4v1635959285000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="L'Atelier Restaurant Location"
              />
            </div>
            
            {/* Map Overlay */}
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-4 luxury-shadow">
              <h4 className="font-playfair font-semibold text-luxury-charcoal mb-1">
                L'Atelier
              </h4>
              <p className="font-inter text-sm text-gray-600">
                Restaurant Gastronomique
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
