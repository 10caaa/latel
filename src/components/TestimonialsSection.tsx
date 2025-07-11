
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Marie-Claire Dubost",
      role: "Critique Gastronomique - Le Figaro",
      content: "Une expérience culinaire absolument remarquable. Le Chef Dubois maîtrise parfaitement l'art de sublimer les produits du terroir français avec une créativité saisissante.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b0e5?q=80&w=150"
    },
    {
      name: "Jean-Pierre Martin",
      role: "Guide Michelin",
      content: "L'Atelier mérite amplement ses deux étoiles. L'harmonie des saveurs, la présentation artistique et le service impeccable en font une adresse incontournable de la capitale.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150"
    },
    {
      name: "Sophie Moreau",
      role: "Cliente Fidèle",
      content: "Chaque visite à L'Atelier est un voyage culinaire unique. L'attention aux détails, l'accueil chaleureux et la qualité exceptionnelle des mets font de ce restaurant notre table de prédilection.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150"
    },
    {
      name: "Antoine Lefevre",
      role: "Chef Étoilé",
      content: "Une technique irréprochable au service d'une créativité débordante. Antoine Dubois redéfinit les codes de la gastronomie française avec brio et élégance.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-luxury-cream">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-6">
            Témoignages
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-3xl mx-auto">
            Les mots de nos invités et de la critique gastronomique témoignent 
            de notre engagement envers l'excellence culinaire.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl p-8 md:p-12 luxury-shadow"
          >
            <div className="text-center">
              {/* Quote Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-8">
                <Quote className="text-luxury-gold" size={32} />
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="text-luxury-gold fill-current" size={24} />
                ))}
              </div>

              {/* Content */}
              <blockquote className="font-inter text-lg md:text-xl text-gray-700 leading-relaxed mb-8 max-w-4xl mx-auto">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentTestimonial].avatar}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="font-playfair text-xl font-semibold text-luxury-charcoal">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="font-inter text-gray-600">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full luxury-shadow flex items-center justify-center text-luxury-charcoal hover:bg-luxury-gold hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full luxury-shadow flex items-center justify-center text-luxury-charcoal hover:bg-luxury-gold hover:text-white transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? "bg-luxury-gold"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
