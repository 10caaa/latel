
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const ChefSection = () => {
  return (
    <section className="py-20 bg-luxury-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image du Chef */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2077"
                alt="Chef Antoine Dubois"
                className="w-full aspect-[4/5] object-cover rounded-2xl luxury-shadow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-2xl" />
            </div>
            
            {/* Détail décoratif */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-luxury-gold rounded-full flex items-center justify-center">
              <Quote className="text-luxury-charcoal" size={32} />
            </div>
          </motion.div>

          {/* Contenu */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 bg-luxury-gold/20 text-luxury-gold rounded-full font-inter text-sm font-medium mb-6"
              >
                Chef Exécutif
              </motion.div>
              
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
                Antoine Dubois
              </h2>
              
              <blockquote className="text-xl md:text-2xl font-light italic text-gray-300 mb-8 leading-relaxed">
                "La cuisine est un langage universel qui exprime l'âme. 
                Chaque plat raconte une histoire, celle de nos terroirs, 
                de nos producteurs et de notre passion."
              </blockquote>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-luxury-gold rounded-full mt-3" />
                <div>
                  <h3 className="font-inter font-semibold text-lg mb-2">Formation</h3>
                  <p className="text-gray-300 leading-relaxed">
                    École culinaire Le Cordon Bleu Paris, stages chez Alain Ducasse 
                    et Joël Robuchon
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-luxury-gold rounded-full mt-3" />
                <div>
                  <h3 className="font-inter font-semibold text-lg mb-2">Récompenses</h3>
                  <p className="text-gray-300 leading-relaxed">
                    2 étoiles Michelin, Prix du Jeune Chef de l'Année 2019, 
                    Meilleur Ouvrier de France
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-luxury-gold rounded-full mt-3" />
                <div>
                  <h3 className="font-inter font-semibold text-lg mb-2">Philosophie</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Cuisine française moderne sublimée par des techniques innovantes 
                    et des produits d'exception
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
