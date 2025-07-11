
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, TrendingUp, Clock, Eye, Edit, Check, X, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/Navigation";

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data
  const stats = [
    {
      title: "Réservations Aujourd'hui",
      value: "32",
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Taux de Remplissage",
      value: "85%",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Clients Actifs",
      value: "248",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Service en Cours",
      value: "22",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const todayReservations = [
    {
      id: 1,
      time: "19:00",
      customer: "Marie Dubois",
      guests: 2,
      experience: "Dîner Romantique",
      status: "confirmed",
      table: "Table 12",
      phone: "+33 1 42 86 87 88"
    },
    {
      id: 2,
      time: "19:30",
      customer: "Jean Martin",
      guests: 4,
      experience: "Repas d'Affaires",
      status: "pending",
      table: "Table 8",
      phone: "+33 1 45 67 89 10"
    },
    {
      id: 3,
      time: "20:00",
      customer: "Sophie Laurent",
      guests: 2,
      experience: "Table du Chef",
      status: "confirmed",
      table: "Comptoir 3",
      phone: "+33 1 48 92 34 56"
    },
    {
      id: 4,
      time: "20:30",
      customer: "Pierre Durand",
      guests: 6,
      experience: "Dîner de Groupe",
      status: "confirmed",
      table: "Salon Privé",
      phone: "+33 1 47 83 95 12"
    },
    {
      id: 5,
      time: "21:00",
      customer: "Claire Moreau",
      guests: 2,
      experience: "Dîner Romantique",
      status: "pending",
      table: "Table 15",
      phone: "+33 1 46 75 28 94"
    }
  ];

  const clients = [
    {
      id: 1,
      name: "Marie Dubois",
      email: "marie.dubois@example.com",
      phone: "+33 1 42 86 87 88",
      lastVisit: "2024-01-15",
      totalVisits: 12,
      preferences: "Végétarien, Table près de la fenêtre"
    },
    {
      id: 2,
      name: "Jean Martin",
      email: "jean.martin@example.com",
      phone: "+33 1 45 67 89 10",
      lastVisit: "2024-01-10",
      totalVisits: 8,
      preferences: "Allergique aux fruits de mer"
    },
    {
      id: 3,
      name: "Sophie Laurent",
      email: "sophie.laurent@example.com",
      phone: "+33 1 48 92 34 56",
      lastVisit: "2024-01-12",
      totalVisits: 15,
      preferences: "Menu dégustation, Vin rouge"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmée';
      case 'pending':
        return 'En attente';
      case 'cancelled':
        return 'Annulée';
      default:
        return status;
    }
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-luxury-charcoal text-white">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-gold mb-4">
              Dashboard Restaurant
            </h1>
            <p className="font-inter text-lg text-gray-300">
              Vue d'ensemble des réservations et gestion clientèle
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="px-6 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card className="bg-white border-0 luxury-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-inter text-sm text-gray-600 mb-1">
                            {stat.title}
                          </p>
                          <p className="font-playfair text-3xl font-bold text-luxury-charcoal">
                            {stat.value}
                          </p>
                        </div>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bgColor}`}>
                          <IconComponent className={`${stat.color}`} size={24} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="reservations" className="space-y-8">
            <TabsList className="bg-gray-800 border border-gray-700">
              <TabsTrigger value="reservations" className="text-white data-[state=active]:bg-luxury-gold data-[state=active]:text-luxury-charcoal">
                Réservations du Jour
              </TabsTrigger>
              <TabsTrigger value="clients" className="text-white data-[state=active]:bg-luxury-gold data-[state=active]:text-luxury-charcoal">
                Gestion Clients
              </TabsTrigger>
              <TabsTrigger value="calendar" className="text-white data-[state=active]:bg-luxury-gold data-[state=active]:text-luxury-charcoal">
                Calendrier
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-luxury-gold data-[state=active]:text-luxury-charcoal">
                Statistiques
              </TabsTrigger>
            </TabsList>

            {/* Reservations Tab */}
            <TabsContent value="reservations">
              <Card className="bg-white border-0 luxury-shadow">
                <CardHeader>
                  <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
                    Réservations - {new Date().toLocaleDateString('fr-FR')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todayReservations.map((reservation) => (
                      <motion.div
                        key={reservation.id}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="bg-luxury-gold text-luxury-charcoal px-3 py-1 rounded-full font-inter font-semibold">
                              {reservation.time}
                            </div>
                            <div>
                              <h3 className="font-inter font-semibold text-luxury-charcoal">
                                {reservation.customer}
                              </h3>
                              <p className="font-inter text-sm text-gray-600">
                                {reservation.guests} personnes • {reservation.experience} • {reservation.table}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Badge className={getStatusColor(reservation.status)}>
                              {getStatusText(reservation.status)}
                            </Badge>
                            
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal">
                                <Eye size={16} />
                              </Button>
                              <Button variant="outline" size="sm" className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal">
                                <Edit size={16} />
                              </Button>
                              {reservation.status === 'pending' && (
                                <>
                                  <Button variant="outline" size="sm" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                                    <Check size={16} />
                                  </Button>
                                  <Button variant="outline" size="sm" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                                    <X size={16} />
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Clients Tab */}
            <TabsContent value="clients">
              <Card className="bg-white border-0 luxury-shadow">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
                      Base Clients
                    </CardTitle>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <Input
                        placeholder="Rechercher un client..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredClients.map((client) => (
                      <motion.div
                        key={client.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-inter font-semibold text-luxury-charcoal text-lg mb-1">
                              {client.name}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="font-inter text-gray-600">Email :</span>
                                <div className="font-inter text-luxury-charcoal">{client.email}</div>
                              </div>
                              <div>
                                <span className="font-inter text-gray-600">Téléphone :</span>
                                <div className="font-inter text-luxury-charcoal">{client.phone}</div>
                              </div>
                              <div>
                                <span className="font-inter text-gray-600">Dernière visite :</span>
                                <div className="font-inter text-luxury-charcoal">
                                  {new Date(client.lastVisit).toLocaleDateString('fr-FR')}
                                </div>
                              </div>
                            </div>
                            <div className="mt-2">
                              <span className="font-inter text-gray-600 text-sm">Préférences : </span>
                              <span className="font-inter text-sm text-luxury-charcoal">{client.preferences}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="font-playfair text-xl font-bold text-luxury-gold">
                                {client.totalVisits}
                              </div>
                              <div className="font-inter text-xs text-gray-600">visites</div>
                            </div>
                            <Button variant="outline" size="sm" className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal">
                              <Eye size={16} className="mr-1" />
                              Détails
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Calendar Tab */}
            <TabsContent value="calendar">
              <Card className="bg-white border-0 luxury-shadow">
                <CardHeader>
                  <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
                    Calendrier des Réservations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-20">
                    <Calendar className="mx-auto text-luxury-gold mb-4" size={64} />
                    <h3 className="font-playfair text-2xl font-semibold text-luxury-charcoal mb-2">
                      Calendrier en Développement
                    </h3>
                    <p className="font-inter text-gray-600">
                      Vue calendrier avec planification des services à venir
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <Card className="bg-white border-0 luxury-shadow">
                <CardHeader>
                  <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
                    Analyses et Statistiques
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-20">
                    <TrendingUp className="mx-auto text-luxury-gold mb-4" size={64} />
                    <h3 className="font-playfair text-2xl font-semibold text-luxury-charcoal mb-2">
                      Tableau de Bord Analytique
                    </h3>
                    <p className="font-inter text-gray-600">
                      Graphiques de fréquentation, revenus et satisfaction client
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
