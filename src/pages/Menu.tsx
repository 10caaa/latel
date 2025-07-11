
import { useState } from "react";
import { motion } from "framer-motion";
import { Wine, Utensils, Coffee, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("entrees");

  const categories = [
    { id: "entrees", name: "Entrées", icon: Utensils },
    { id: "plats", name: "Plats", icon: Star },
    { id: "desserts", name: "Desserts", icon: Coffee },
    { id: "vins", name: "Vins", icon: Wine }
  ];

  const menuItems = {
    entrees: [
      {
        name: "Caviar Osciètre",
        description: "Caviar français servi traditionellement avec blinis et crème fraîche",
        price: "95€",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069"
      },
      {
        name: "Foie Gras Mi-Cuit",
        description: "Foie gras des Landes, chutney de figues et pain brioche toasté",
        price: "42€",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?q=80&w=2062"
      },
      {
        name: "Tartare de Saint-Jacques",
        description: "Noix de Saint-Jacques bretonnes, avocat, citron vert et huile d'olive",
        price: "38€",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=2074"
      }
    ],
    plats: [
      {
        name: "Homard Bleu de Bretagne",
        description: "Homard grillé, beurre aux herbes et légumes de saison",
        price: "78€",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=2075"
      },
      {
        name: "Bœuf de Kobe",
        description: "Filet de bœuf de Kobe, jus corsé et purée de pommes de terre à la truffe",
        price: "85€",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070"
      },
      {
        name: "Bar de Ligne",
        description: "Filet de bar sauvage, fondue de poireaux et beurre blanc",
        price: "52€",
        image: "https://images.unsplash.com/photo-1559847844-d7b4c3b1af5b?q=80&w=2069"
      }
    ],
    desserts: [
      {
        name: "Soufflé au Grand Marnier",
        description: "Soufflé chaud parfumé au Grand Marnier, glace vanille Bourbon",
        price: "24€",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=2128"
      },
      {
        name: "Tarte Tatin Revisitée",
        description: "Tarte aux pommes caramélisées, glace cannelle et tuile aux amandes",
        price: "22€",
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2039"
      },
      {
        name: "Mille-Feuille Vanille",
        description: "Feuilletage croustillant, crème pâtissière vanille Madagascar",
        price: "20€",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2089"
      }
    ],
    vins: [
      {
        name: "Champagne Dom Pérignon 2012",
        description: "Cuvée prestige, bulles fines et arômes complexes",
        price: "280€",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2069"
      },
      {
        name: "Bordeaux Pauillac 2015",
        description: "Grand cru classé, tanins soyeux et finale longue",
        price: "150€",
        image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2070"
      },
      {
        name: "Bourgogne Chablis Premier Cru",
        description: "Vin blanc minéral, notes d'agrumes et de pierre à fusil",
        price: "85€",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2069"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-luxury-cream">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            className="font-playfair text-4xl md:text-6xl font-bold text-luxury-charcoal mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Notre Menu
          </motion.h1>
          <motion.p 
            className="font-inter text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Une carte créative et raffinée, élaborée avec les meilleurs produits du terroir français. 
            Chaque plat est une invitation au voyage culinaire.
          </motion.p>
        </div>
      </section>

      {/* Menu Navigation */}
      <section className="px-6 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center">
            <div className="flex space-x-2 bg-white rounded-full p-2 luxury-shadow">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-full font-inter font-medium transition-all duration-300 ${
                      activeCategory === category.id
                        ? "bg-luxury-gold text-luxury-charcoal shadow-md"
                        : "text-gray-600 hover:text-luxury-gold"
                    }`}
                  >
                    <IconComponent size={20} />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden luxury-shadow border-0 bg-white hover:shadow-2xl transition-all duration-500">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-playfair text-xl font-semibold text-luxury-charcoal">
                        {item.name}
                      </h3>
                      <span className="font-playfair text-xl font-bold text-luxury-gold">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-inter text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Dégustation CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center bg-luxury-charcoal rounded-3xl p-12 luxury-shadow"
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
              Menu Dégustation du Chef
            </h2>
            <p className="font-inter text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Laissez-vous surprendre par notre menu dégustation en 7 services, 
              une expérience culinaire unique créée spécialement par le Chef Antoine Dubois.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="text-center">
                <div className="font-playfair text-4xl font-bold text-luxury-gold">7</div>
                <div className="font-inter text-sm text-gray-300">Services</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-4xl font-bold text-luxury-gold">180€</div>
                <div className="font-inter text-sm text-gray-300">Par personne</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-4xl font-bold text-luxury-gold">+65€</div>
                <div className="font-inter text-sm text-gray-300">Accord mets-vins</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
