
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, ChefHat, Heart, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import ReservationForm from "@/components/ReservationForm";

const Reservation = () => {
  return (
    <div className="min-h-screen bg-luxury-cream">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            className="font-playfair text-4xl md:text-6xl font-bold text-luxury-charcoal mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Réservez votre Table
          </motion.h1>
          <motion.p 
            className="font-inter text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Vivez une expérience gastronomique d'exception dans notre restaurant étoilé
          </motion.p>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <ReservationForm />
        </div>
      </section>
    </div>
  );
};

export default Reservation;
