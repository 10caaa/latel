
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const ChefSection = () => {
  return (
    <section className="py-20 px-6 bg-luxury-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo du Chef */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl luxury-shadow">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2077"
                alt="Chef Antoine Dubois"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/20 to-transparent" />
            </div>
            
            {/* Badge étoile Michelin */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-luxury-gold rounded-full p-6 luxury-shadow"
            >
              <div className="text-center">
                <div className="font-playfair text-2xl font-bold text-luxury-charcoal">★★</div>
                <div className="font-inter text-xs text-luxury-charcoal font-medium">MICHELIN</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contenu */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.h2 
                className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Chef Antoine Dubois
              </motion.h2>
              <motion.p 
                className="font-inter text-xl text-gray-600"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Maître de la Haute Cuisine Française
              </motion.p>
            </div>

            {/* Citation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Quote className="absolute -top-4 -left-4 text-luxury-gold opacity-20" size={48} />
              <blockquote className="font-playfair text-2xl italic text-luxury-charcoal pl-8 border-l-4 border-luxury-gold">
                "La cuisine est un art qui nourrit l'âme autant que le corps. Chaque plat raconte une histoire, chaque saveur éveille une émotion."
              </blockquote>
            </motion.div>

            {/* Biographie */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="font-inter text-gray-700 leading-relaxed">
                Formé dans les plus grandes maisons parisiennes, le Chef Antoine Dubois a forgé son style unique en alliant tradition française et innovation contemporaine. Ses 15 années d'expérience l'ont mené des cuisines du Ritz aux étoiles Michelin.
              </p>
              <p className="font-inter text-gray-700 leading-relaxed">
                Passionné par les produits du terroir et les techniques ancestrales, il sublime chaque ingrédient pour créer une expérience gastronomique inoubliable. Son approche artistique de la cuisine fait de chaque assiette une œuvre d'art.
              </p>
            </motion.div>

            {/* Accomplissements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              <div className="text-center">
                <div className="font-playfair text-3xl font-bold text-luxury-gold">2★</div>
                <div className="font-inter text-sm text-gray-600">Étoiles Michelin</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-3xl font-bold text-luxury-gold">15</div>
                <div className="font-inter text-sm text-gray-600">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-3xl font-bold text-luxury-gold">5</div>
                <div className="font-inter text-sm text-gray-600">Prix culinaires</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
