
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Adresse",
      details: ["15 Avenue des Champs-Élysées", "75008 Paris, France"],
      color: "text-luxury-gold"
    },
    {
      icon: Clock,
      title: "Horaires",
      details: ["Mar-Sam: 19h00 - 23h00", "Dimanche: 12h00 - 15h00"],
      color: "text-luxury-gold"
    },
    {
      icon: Phone,
      title: "Réservations",
      details: ["+33 1 42 86 87 88", "Disponible 24h/24"],
      color: "text-luxury-gold"
    },
    {
      icon: Mail,
      title: "Contact",
      details: ["contact@atelier-restaurant.fr", "Réponse sous 24h"],
      color: "text-luxury-gold"
    }
  ];

  return (
    <section className="py-20 px-6 bg-luxury-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
                Nous Contacter
              </h2>
              <p className="font-inter text-xl text-gray-300 leading-relaxed">
                Réservez votre table pour une expérience culinaire d'exception au cœur de Paris
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="glass-effect border-0 bg-white/5 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-full bg-luxury-gold/20 ${info.color}`}>
                            <IconComponent size={24} />
                          </div>
                          <div>
                            <h3 className="font-inter font-semibold text-white mb-2">
                              {info.title}
                            </h3>
                            {info.details.map((detail, detailIndex) => (
                              <p key={detailIndex} className="font-inter text-sm text-gray-300">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <Button 
                asChild
                size="lg"
                className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 luxury-shadow"
              >
                <Link to="/reservation">Réserver Maintenant</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Carte Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="h-full min-h-[500px]"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden luxury-shadow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2734719928946!2d2.3069059156751684!3d48.86962277928731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fec70fb1d8d%3A0x40b82c3688c9460!2sChamps-%C3%89lys%C3%A9es%2C%2075008%20Paris%2C%20France!5e0!3m2!1sen!2sfr!4v1635789123456!5m2!1sen!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
