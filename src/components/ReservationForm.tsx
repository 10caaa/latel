
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, ChefHat, Heart, Briefcase, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ReservationForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    experience: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    requests: ""
  });

  const experiences = [
    {
      id: "romantic",
      name: "Dîner Romantique",
      description: "Table intimiste avec vue, menu dégustation pour deux",
      icon: Heart,
      price: "180€/pers"
    },
    {
      id: "business",
      name: "Repas d'Affaires",
      description: "Espace privatif, service discret, menu du jour",
      icon: Briefcase,
      price: "95€/pers"
    },
    {
      id: "chef",
      name: "Table du Chef",
      description: "Expérience unique au comptoir, interaction avec le chef",
      icon: ChefHat,
      price: "250€/pers"
    }
  ];

  const timeSlots = [
    "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast.success("Réservation confirmée ! Nous vous enverrons une confirmation par email.");
    
    // Animate success
    setStep(4);
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Progress Steps */}
      <div className="lg:col-span-1">
        <Card className="sticky top-32 luxury-shadow border-0 bg-white">
          <CardHeader>
            <CardTitle className="font-playfair text-2xl text-luxury-charcoal">
              Votre Réservation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { number: 1, title: "Date & Heure", completed: step > 1 },
              { number: 2, title: "Expérience", completed: step > 2 },
              { number: 3, title: "Vos Informations", completed: step > 3 },
              { number: 4, title: "Confirmation", completed: step === 4 }
            ].map((stepItem) => (
              <div key={stepItem.number} className="flex items-center space-x-3">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                    stepItem.completed 
                      ? "bg-luxury-gold text-luxury-charcoal" 
                      : step === stepItem.number
                      ? "bg-luxury-gold/20 text-luxury-gold border-2 border-luxury-gold"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {stepItem.completed ? <Check size={16} /> : stepItem.number}
                </div>
                <span 
                  className={`font-inter ${
                    step === stepItem.number || stepItem.completed
                      ? "text-luxury-charcoal font-medium" 
                      : "text-gray-400"
                  }`}
                >
                  {stepItem.title}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Form Content */}
      <div className="lg:col-span-2">
        <Card className="luxury-shadow border-0 bg-white">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Date & Time */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="font-playfair text-3xl font-bold text-luxury-charcoal mb-6">
                    Choisissez votre Date
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <Label htmlFor="date" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Date souhaitée
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="guests" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Nombre de convives
                      </Label>
                      <Select value={formData.guests} onValueChange={(value) => setFormData({...formData, guests: value})}>
                        <SelectTrigger className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold">
                          <SelectValue placeholder="Sélectionnez" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,6,7,8].map(num => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'personne' : 'personnes'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mb-8">
                    <Label className="font-inter font-medium text-luxury-charcoal mb-4 block">
                      Heure souhaitée
                    </Label>
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setFormData({...formData, time})}
                          className={`p-3 rounded-lg border-2 font-inter font-medium transition-all ${
                            formData.time === time
                              ? "border-luxury-gold bg-luxury-gold text-luxury-charcoal"
                              : "border-gray-300 hover:border-luxury-gold"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    type="button"
                    onClick={nextStep}
                    disabled={!formData.date || !formData.guests || !formData.time}
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold py-3 rounded-full text-lg"
                  >
                    Continuer
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Experience Selection */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="font-playfair text-3xl font-bold text-luxury-charcoal mb-6">
                    Choisissez votre Expérience
                  </h2>
                  
                  <div className="space-y-4 mb-8">
                    {experiences.map((exp) => {
                      const IconComponent = exp.icon;
                      return (
                        <div
                          key={exp.id}
                          onClick={() => setFormData({...formData, experience: exp.id})}
                          className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.experience === exp.id
                              ? "border-luxury-gold bg-luxury-gold/10"
                              : "border-gray-300 hover:border-luxury-gold"
                          }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center">
                              <IconComponent className="text-luxury-charcoal" size={24} />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-2">
                                <h3 className="font-playfair text-xl font-semibold text-luxury-charcoal">
                                  {exp.name}
                                </h3>
                                <span className="font-inter font-bold text-luxury-gold">
                                  {exp.price}
                                </span>
                              </div>
                              <p className="font-inter text-gray-600">
                                {exp.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex space-x-4">
                    <Button 
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="flex-1 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                    >
                      Retour
                    </Button>
                    <Button 
                      type="button"
                      onClick={nextStep}
                      disabled={!formData.experience}
                      className="flex-1 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                    >
                      Continuer
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Personal Information */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="font-playfair text-3xl font-bold text-luxury-charcoal mb-6">
                    Vos Informations
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <Label htmlFor="firstName" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Prénom
                      </Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="lastName" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Nom
                      </Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <Label htmlFor="email" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                        Téléphone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-8">
                    <Label htmlFor="requests" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                      Demandes particulières (optionnel)
                    </Label>
                    <Textarea
                      id="requests"
                      value={formData.requests}
                      onChange={(e) => setFormData({...formData, requests: e.target.value})}
                      className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      rows={4}
                      placeholder="Allergies, anniversaire, préférences particulières..."
                    />
                  </div>

                  <div className="flex space-x-4">
                    <Button 
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="flex-1 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                    >
                      Retour
                    </Button>
                    <Button 
                      type="submit"
                      disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                      className="flex-1 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                    >
                      Confirmer la Réservation
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="text-luxury-charcoal" size={32} />
                  </div>
                  
                  <h2 className="font-playfair text-3xl font-bold text-luxury-charcoal mb-4">
                    Réservation Confirmée !
                  </h2>
                  
                  <p className="font-inter text-gray-600 mb-8">
                    Merci {formData.firstName}, votre table est réservée. 
                    Vous recevrez une confirmation par email dans quelques instants.
                  </p>

                  <div className="bg-luxury-cream rounded-xl p-6 mb-8">
                    <h3 className="font-playfair text-xl font-semibold text-luxury-charcoal mb-4">
                      Récapitulatif de votre réservation
                    </h3>
                    <div className="space-y-2 text-left">
                      <div className="flex justify-between">
                        <span className="font-inter text-gray-600">Date :</span>
                        <span className="font-inter font-medium">{formData.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-inter text-gray-600">Heure :</span>
                        <span className="font-inter font-medium">{formData.time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-inter text-gray-600">Convives :</span>
                        <span className="font-inter font-medium">{formData.guests} personnes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-inter text-gray-600">Expérience :</span>
                        <span className="font-inter font-medium">
                          {experiences.find(exp => exp.id === formData.experience)?.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    asChild
                    className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold px-8 py-3 rounded-full"
                  >
                    <a href="/">Retour à l'Accueil</a>
                  </Button>
                </motion.div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReservationForm;
