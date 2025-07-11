
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const MenuPreview = () => {
  const dishes = [
    {
      name: "Langoustines Bretonnes",
      description: "Émulsion de caviar Ossetra, crème de topinambour",
      price: "48€",
      category: "Entrée",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?q=80&w=1974"
    },
    {
      name: "Turbot de Ligne",
      description: "Beurre blanc aux herbes folles, légumes de saison",
      price: "65€",
      category: "Poisson",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069"
    },
    {
      name: "Bœuf de Wagyu",
      description: "Cuisson basse température, jus corsé, moelle grillée",
      price: "85€",
      category: "Viande",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070"
    },
    {
      name: "Soufflé Grand Marnier",
      description: "Crème anglaise vanille Madagascar",
      price: "22€",
      category: "Dessert",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1964"
    }
  ];

  return (
    <section id="menu-preview" className="py-20 px-6 bg-luxury-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-4">
            Nos Créations Signature
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Chaque plat est une œuvre d'art culinaire, créée avec passion par notre chef étoilé
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden luxury-shadow hover:shadow-2xl transition-all duration-500 border-0 bg-white">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dish.image} 
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-luxury-gold text-luxury-charcoal font-inter font-semibold">
                      {dish.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-playfair text-2xl font-semibold text-luxury-charcoal">
                      {dish.name}
                    </h3>
                    <span className="font-inter text-xl font-bold text-luxury-gold">
                      {dish.price}
                    </span>
                  </div>
                  <p className="font-inter text-gray-600 leading-relaxed">
                    {dish.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
