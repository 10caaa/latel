
import { motion } from "framer-motion";
import { Award, Users, Clock } from "lucide-react";

const StorySection = () => {
  return (
    <section className="py-20 px-6 bg-luxury-charcoal text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-luxury-gold">
              Notre Histoire
            </h2>
            <p className="font-inter text-lg leading-relaxed mb-6 text-gray-300">
              Depuis 1985, L'Atelier Gastronomique perpétue l'art de la haute cuisine française. 
              Notre chef étoilé, formé dans les plus grandes maisons, sublime les produits d'exception 
              avec créativité et respect de la tradition.
            </p>
            <p className="font-inter text-lg leading-relaxed mb-8 text-gray-300">
              Chaque service est une expérience unique, orchestrée dans un cadre d'exception 
              où l'excellence culinaire rencontre l'art de recevoir à la française.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-luxury-gold rounded-full mb-3 mx-auto">
                  <Award className="text-luxury-charcoal" size={24} />
                </div>
                <div className="font-playfair text-2xl font-bold text-luxury-gold">2</div>
                <div className="font-inter text-sm text-gray-400">Étoiles Michelin</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-luxury-gold rounded-full mb-3 mx-auto">
                  <Users className="text-luxury-charcoal" size={24} />
                </div>
                <div className="font-playfair text-2xl font-bold text-luxury-gold">38</div>
                <div className="font-inter text-sm text-gray-400">Ans d'Excellence</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-luxury-gold rounded-full mb-3 mx-auto">
                  <Clock className="text-luxury-charcoal" size={24} />
                </div>
                <div className="font-playfair text-2xl font-bold text-luxury-gold">50K+</div>
                <div className="font-inter text-sm text-gray-400">Clients Satisfaits</div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl luxury-shadow">
              <img 
                src="https://images.unsplash.com/photo-1577308856961-8e4d0bd7f0f0?q=80&w=2070"
                alt="Chef en cuisine"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/50 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-luxury-gold text-luxury-charcoal p-6 rounded-2xl luxury-shadow">
              <div className="font-playfair text-xl font-bold">Chef Étoilé</div>
              <div className="font-inter text-sm">Maître Cuisinier de France</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
