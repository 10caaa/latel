
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MapPin, Clock, Phone, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MenuPreview from "@/components/MenuPreview";
import StorySection from "@/components/StorySection";
import ChefSection from "@/components/ChefSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <StorySection />
      <MenuPreview />
      <ChefSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
