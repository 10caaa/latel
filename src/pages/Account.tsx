
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Calendar, Settings, LogOut, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import LoginForm from "@/components/LoginForm";

const Account = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    firstName: "Marie",
    lastName: "Dubois",
    email: "marie.dubois@example.com",
    phone: "+33 1 42 86 87 88"
  });

  const reservations = [
    {
      id: 1,
      date: "2024-01-15",
      time: "20:00",
      guests: 2,
      experience: "Dîner Romantique",
      status: "confirmed"
    },
    {
      id: 2,
      date: "2024-01-22",
      time: "19:30",
      guests: 4,
      experience: "Repas d'Affaires",
      status: "pending"
    },
    {
      id: 3,
      date: "2023-12-18",
      time: "20:30",
      guests: 2,
      experience: "Table du Chef",
      status: "completed"
    }
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-luxury-cream">
        <Navigation />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-md mx-auto">
            <LoginForm onLogin={() => setIsLoggedIn(true)} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-cream">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-charcoal mb-4">
              Mon Compte
            </h1>
            <p className="font-inter text-lg text-gray-600">
              Bienvenue, {user.firstName} {user.lastName}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Account Content */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="reservations" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 bg-white luxury-shadow">
              <TabsTrigger value="reservations" className="flex items-center space-x-2">
                <Calendar size={16} />
                <span>Mes Réservations</span>
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center space-x-2">
                <User size={16} />
                <span>Profil</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center space-x-2">
                <Settings size={16} />
                <span>Paramètres</span>
              </TabsTrigger>
            </TabsList>

            {/* Reservations Tab */}
            <TabsContent value="reservations">
              <div className="space-y-6">
                <h2 className="font-playfair text-2xl font-semibold text-luxury-charcoal">
                  Historique des Réservations
                </h2>
                
                <div className="grid gap-6">
                  {reservations.map((reservation) => (
                    <motion.div
                      key={reservation.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Card className="luxury-shadow border-0 bg-white">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <h3 className="font-playfair text-xl font-semibold text-luxury-charcoal">
                                  {reservation.experience}
                                </h3>
                                <Badge 
                                  className={
                                    reservation.status === 'confirmed' 
                                      ? 'bg-green-100 text-green-800'
                                      : reservation.status === 'pending'
                                      ? 'bg-yellow-100 text-yellow-800'
                                      : 'bg-gray-100 text-gray-800'
                                  }
                                >
                                  {reservation.status === 'confirmed' ? 'Confirmée' : 
                                   reservation.status === 'pending' ? 'En attente' : 'Terminée'}
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-3 gap-4 text-sm">
                                <div>
                                  <span className="font-inter text-gray-600">Date :</span>
                                  <div className="font-inter font-medium text-luxury-charcoal">
                                    {new Date(reservation.date).toLocaleDateString('fr-FR')}
                                  </div>
                                </div>
                                <div>
                                  <span className="font-inter text-gray-600">Heure :</span>
                                  <div className="font-inter font-medium text-luxury-charcoal">
                                    {reservation.time}
                                  </div>
                                </div>
                                <div>
                                  <span className="font-inter text-gray-600">Convives :</span>
                                  <div className="font-inter font-medium text-luxury-charcoal">
                                    {reservation.guests} personnes
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {reservation.status !== 'completed' && (
                              <div className="flex space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal"
                                >
                                  <Edit size={16} className="mr-1" />
                                  Modifier
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                                >
                                  <Trash2 size={16} className="mr-1" />
                                  Annuler
                                </Button>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card className="luxury-shadow border-0 bg-white">
                <CardHeader>
                  <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
                    Informations Personnelles
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Prénom
                      </Label>
                      <Input
                        id="firstName"
                        value={user.firstName}
                        onChange={(e) => setUser({...user, firstName: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="lastName" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Nom
                      </Label>
                      <Input
                        id="lastName"
                        value={user.lastName}
                        onChange={(e) => setUser({...user, lastName: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={user.email}
                        onChange={(e) => setUser({...user, email: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Téléphone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={user.phone}
                        onChange={(e) => setUser({...user, phone: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      />
                    </div>
                  </div>

                  <Button className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-6 py-2 rounded-full">
                    Sauvegarder les modifications
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <div className="space-y-6">
                <Card className="luxury-shadow border-0 bg-white">
                  <CardHeader>
                    <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
                      Paramètres du Compte
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-inter font-semibold text-luxury-charcoal mb-4">
                        Changer le mot de passe
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="currentPassword" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                            Mot de passe actuel
                          </Label>
                          <Input
                            id="currentPassword"
                            type="password"
                            className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                          />
                        </div>
                        <div>
                          <Label htmlFor="newPassword" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                            Nouveau mot de passe
                          </Label>
                          <Input
                            id="newPassword"
                            type="password"
                            className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                          />
                        </div>
                        <div>
                          <Label htmlFor="confirmPassword" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                            Confirmer le nouveau mot de passe
                          </Label>
                          <Input
                            id="confirmPassword"
                            type="password"
                            className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                          />
                        </div>
                        <Button className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-6 py-2 rounded-full">
                          Changer le mot de passe
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="luxury-shadow border-0 bg-white">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-inter font-semibold text-luxury-charcoal mb-2">
                          Supprimer le compte
                        </h3>
                        <p className="font-inter text-gray-600 text-sm">
                          Cette action est irréversible. Toutes vos données seront supprimées.
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        className="font-inter font-semibold px-6 py-2 rounded-full"
                      >
                        <Trash2 size={16} className="mr-2" />
                        Supprimer
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="luxury-shadow border-0 bg-white">
                  <CardContent className="p-6">
                    <Button
                      onClick={() => setIsLoggedIn(false)}
                      variant="outline"
                      className="w-full border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                    >
                      <LogOut size={16} className="mr-2" />
                      Se déconnecter
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Account;
