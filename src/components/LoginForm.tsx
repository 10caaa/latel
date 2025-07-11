
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

interface LoginFormProps {
  onLogin: () => void;
}

const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [registerData, setRegisterData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Connexion réussie !");
    onLogin();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }
    toast.success("Compte créé avec succès !");
    onLogin();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Card className="luxury-shadow border-0 bg-white">
        <CardHeader className="text-center">
          <CardTitle className="font-playfair text-3xl font-bold text-luxury-charcoal">
            Bienvenue
          </CardTitle>
          <p className="font-inter text-gray-600">
            Accédez à votre espace personnel
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Connexion</TabsTrigger>
              <TabsTrigger value="register">Inscription</TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="loginEmail" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="loginEmail"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="loginPassword" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                    Mot de passe
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="loginPassword"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="text-right">
                  <a href="#" className="font-inter text-sm text-luxury-gold hover:underline">
                    Mot de passe oublié ?
                  </a>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                >
                  Se connecter
                </Button>
              </form>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                      Prénom
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <Input
                        id="firstName"
                        value={registerData.firstName}
                        onChange={(e) => setRegisterData({...registerData, firstName: e.target.value})}
                        className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                        placeholder="Marie"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="lastName" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                      Nom
                    </Label>
                    <Input
                      id="lastName"
                      value={registerData.lastName}
                      onChange={(e) => setRegisterData({...registerData, lastName: e.target.value})}
                      className="border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="Dubois"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="registerEmail" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="registerEmail"
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                      className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                    Téléphone
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="phone"
                      type="tel"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({...registerData, phone: e.target.value})}
                      className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="+33 1 42 86 87 88"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="registerPassword" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                    Mot de passe
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="registerPassword"
                      type="password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                      className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="font-inter font-medium text-luxury-charcoal mb-2 block">
                    Confirmer le mot de passe
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                      className="pl-12 border-gray-300 focus:border-luxury-gold focus:ring-luxury-gold"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-inter font-semibold py-3 rounded-full"
                >
                  Créer mon compte
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default LoginForm;
