
import { motion } from "framer-motion";
import { Award, Users, Clock, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Une passion authentique pour l'art culinaire qui guide chacune de nos créations"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "La recherche constante de l'excellence dans chaque détail, de l'assiette au service"
    },
    {
      icon: Users,
      title: "Convivialité",
      description: "Un accueil chaleureux et personnalisé pour créer des moments inoubliables"
    },
    {
      icon: Clock,
      title: "Tradition",
      description: "Le respect des traditions culinaires françaises revisitées avec modernité"
    }
  ];

  const timeline = [
    {
      year: "2019",
      title: "Ouverture de L'Atelier",
      description: "Inauguration de notre restaurant dans le prestigieux 8ème arrondissement de Paris"
    },
    {
      year: "2020",
      title: "Première Étoile Michelin",
      description: "Reconnaissance de notre excellence culinaire par le Guide Michelin"
    },
    {
      year: "2022",
      title: "Deuxième Étoile",
      description: "Consécration ultime avec l'obtention de notre deuxième étoile Michelin"
    },
    {
      year: "2024",
      title: "Prix du Meilleur Service",
      description: "Récompense pour l'excellence de notre accueil et service en salle"
    }
  ];

  return (
    <div className="min-h-screen bg-luxury-cream">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070"
            alt="Restaurant interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-luxury-charcoal/60" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <motion.h1 
            className="font-playfair text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            À Propos de L'Atelier
          </motion.h1>
          <motion.p 
            className="font-inter text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Depuis 2019, L'Atelier incarne l'excellence de la gastronomie française contemporaine. 
            Notre vision est de créer une expérience culinaire unique où tradition et innovation se rencontrent 
            pour éveiller tous vos sens.
          </motion.p>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-6">
                Notre Histoire
              </h2>
              <div className="space-y-6">
                <p className="font-inter text-gray-700 text-lg leading-relaxed">
                  L'Atelier est né de la vision du Chef Antoine Dubois de créer un lieu d'exception 
                  où la haute gastronomie française rencontre l'art de vivre parisien. Situé au cœur 
                  des Champs-Élysées, notre restaurant propose une expérience culinaire raffinée 
                  dans un cadre élégant et contemporain.
                </p>
                <p className="font-inter text-gray-700 text-lg leading-relaxed">
                  Chaque plat est une œuvre d'art culinaire, élaborée avec les meilleurs produits 
                  du terroir français et sublimée par des techniques innovantes. Notre équipe 
                  passionnée s'engage à offrir un service d'excellence pour faire de chaque 
                  visite un moment inoubliable.
                </p>
                <p className="font-inter text-gray-700 text-lg leading-relaxed">
                  Récompensés par deux étoiles Michelin, nous continuons d'innover tout en 
                  respectant les traditions qui font la richesse de la cuisine française.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074"
                alt="Intérieur du restaurant"
                className="w-full h-[500px] object-cover rounded-2xl luxury-shadow"
              />
              <div className="absolute -bottom-8 -left-8 bg-luxury-gold rounded-2xl p-6 luxury-shadow">
                <div className="text-center">
                  <div className="font-playfair text-3xl font-bold text-luxury-charcoal">★★</div>
                  <div className="font-inter text-sm text-luxury-charcoal font-medium">MICHELIN</div>
                  <div className="font-inter text-xs text-luxury-charcoal">2024</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 px-6 bg-luxury-cream">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-6">
              Nos Valeurs
            </h2>
            <p className="font-inter text-lg text-gray-600 max-w-3xl mx-auto">
              Les principes fondamentaux qui guident notre approche culinaire et notre service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center h-full luxury-shadow border-0 bg-white hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <IconComponent className="text-luxury-gold" size={32} />
                      </div>
                      <h3 className="font-playfair text-xl font-semibold text-luxury-charcoal mb-4">
                        {value.title}
                      </h3>
                      <p className="font-inter text-gray-600 text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-6">
              Notre Parcours
            </h2>
            <p className="font-inter text-lg text-gray-600">
              Les moments clés qui ont marqué l'histoire de L'Atelier
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-luxury-gold/20" />
            
            {timeline.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-luxury-gold rounded-full border-4 border-white luxury-shadow z-10" />
                
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'pl-8'}`}>
                  <Card className="luxury-shadow border-0 bg-white">
                    <CardContent className="p-6">
                      <div className="font-playfair text-2xl font-bold text-luxury-gold mb-2">
                        {event.year}
                      </div>
                      <h3 className="font-playfair text-xl font-semibold text-luxury-charcoal mb-3">
                        {event.title}
                      </h3>
                      <p className="font-inter text-gray-600 text-sm">
                        {event.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 px-6 bg-luxury-charcoal">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              Notre Équipe
            </h2>
            <p className="font-inter text-lg text-gray-300 max-w-3xl mx-auto">
              Une équipe passionnée et talentueuse, unie par la même vision d'excellence culinaire
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="font-playfair text-4xl font-bold text-luxury-gold mb-2">25+</div>
              <div className="font-inter text-sm">Membres d'équipe</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="font-playfair text-4xl font-bold text-luxury-gold mb-2">15</div>
              <div className="font-inter text-sm">Années d'expérience moyenne</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="font-playfair text-4xl font-bold text-luxury-gold mb-2">8</div>
              <div className="font-inter text-sm">Langues parlées</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="font-playfair text-4xl font-bold text-luxury-gold mb-2">100%</div>
              <div className="font-inter text-sm">Dévoués à l'excellence</div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
