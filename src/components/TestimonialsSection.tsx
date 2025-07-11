
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Critique Gastronomique",
      content: "Une expérience transcendante. Chaque bouchée est un voyage sensoriel d'une rare intensité. L'Atelier redéfinit l'art culinaire français.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c788?q=80&w=1974"
    },
    {
      name: "Jean-Pierre Martin",
      role: "Guide Michelin",
      content: "Un temple de la gastronomie où la perfection technique rencontre une créativité sans limites. Service impeccable, cadre d'exception.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070"
    },
    {
      name: "Sophie Laurent",
      role: "Blogueuse Culinaire",
      content: "L'Atelier n'est pas qu'un restaurant, c'est une œuvre d'art totale. L'harmonie parfaite entre saveurs, présentation et ambiance.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-4">
            Ce qu'ils disent de nous
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Les avis de nos clients et des experts gastronomiques
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full luxury-shadow hover:shadow-2xl transition-all duration-500 border-0 bg-luxury-cream">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <Quote className="text-luxury-gold mr-2" size={24} />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="text-luxury-gold fill-current" size={16} />
                      ))}
                    </div>
                  </div>
                  
                  <p className="font-inter text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <div className="font-playfair font-semibold text-luxury-charcoal">
                        {testimonial.name}
                      </div>
                      <div className="font-inter text-sm text-gray-600">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
