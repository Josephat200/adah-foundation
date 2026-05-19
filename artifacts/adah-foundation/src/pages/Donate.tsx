import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, 
  Smartphone, 
  Package, 
  Globe, 
  CheckCircle2,
  TreePine,
  GraduationCap
} from "lucide-react";

export default function Donate() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const defaultType = searchParams.get("type") || "one-time";
  
  const { toast } = useToast();
  const [donationType, setDonationType] = useState(defaultType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for your interest! We will get back to you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  const scrollToDonate = () => {
    document.getElementById("donate-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-primary py-24 text-primary-foreground text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-8">
            <Heart className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight">
            Partner with Us for Lasting Impact — Donate Today, Transform Lives Tomorrow
          </h1>
          <p className="text-xl text-primary-foreground/90 leading-relaxed mb-10 max-w-3xl mx-auto">
            Support The Adah Foundation in reaching more girls with menstrual dignity, advancing environmental conservation through tree planting, and hosting empowering health talks. Together, we create stronger, healthier, and more equitable communities.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="rounded-full text-lg h-14 px-12"
            onClick={scrollToDonate}
          >
            Donate Now
          </Button>
        </motion.div>
      </section>

      {/* Why Donate & Impact */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">Why Donate?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Your donation directly fuels life-changing work that empowers girls, strengthens communities, and protects the environment in Kenya. By supporting us, you help combat menstrual poverty, reduce school dropouts, promote health and hygiene education, advance climate action through tree planting, and build safer, more equitable spaces free from gender-based violence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm"
            >
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">Our Impact in Action</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <p className="text-foreground leading-relaxed pt-2">Girls gain knowledge on menstrual health and hygiene, receive dignity kits, and stay in school.</p>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <TreePine className="w-5 h-5" />
                  </div>
                  <p className="text-foreground leading-relaxed pt-2">Communities plant trees to fight climate change, improve soil health, and foster sustainable agriculture.</p>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <Heart className="w-5 h-5" />
                  </div>
                  <p className="text-foreground leading-relaxed pt-2">Through partnerships, we deliver combined environmental conservation, health talks, and empowerment events.</p>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ways to Donate */}
      <section className="py-24 bg-card border-t border-border text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-16">Ways to Support Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-background border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">M-Pesa</h3>
                <p className="text-muted-foreground mb-6">For local Kenya supporters. Fast and direct contribution.</p>
                <div className="bg-muted p-4 rounded-xl font-mono text-lg font-bold text-foreground">
                  Send to: 0707893782
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">International</h3>
                <p className="text-muted-foreground mb-6">PayPal or wire transfer. Secure international support.</p>
                <div className="bg-muted p-4 rounded-xl text-foreground font-medium">
                  Contact us for guidance
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-6">
                  <Package className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">In-Kind & Volunteer</h3>
                <p className="text-muted-foreground mb-6">Sanitary products, seedlings, books, or volunteer time.</p>
                <div className="bg-muted p-4 rounded-xl text-foreground font-medium">
                  Reach out to coordinate
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section id="donate-section" className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-3xl p-8 md:p-12 border border-border shadow-lg">
            <h2 className="text-3xl font-display font-bold text-foreground mb-8 text-center">Coordinate Your Support</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <Label className="text-base">1. How would you like to help?</Label>
                <RadioGroup 
                  defaultValue={donationType} 
                  onValueChange={setDonationType}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  <div>
                    <RadioGroupItem value="one-time" id="one-time" className="peer sr-only" />
                    <Label
                      htmlFor="one-time"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer text-center h-full"
                    >
                      <span className="font-bold mb-1">One-Time</span>
                      <span className="text-xs text-muted-foreground font-normal">Every shilling counts!</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="recurring" id="recurring" className="peer sr-only" />
                    <Label
                      htmlFor="recurring"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer text-center h-full"
                    >
                      <span className="font-bold mb-1">Monthly</span>
                      <span className="text-xs text-muted-foreground font-normal">Ongoing impact.</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="partner" id="partner" className="peer sr-only" />
                    <Label
                      htmlFor="partner"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer text-center h-full"
                    >
                      <span className="font-bold mb-1">Partner/Sponsor</span>
                      <span className="text-xs text-muted-foreground font-normal">Large-scale projects.</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label className="text-base">2. Your Details</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Name / Organization</Label>
                    <Input id="name" placeholder="John Doe" required className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required className="h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">Phone Number (Optional)</Label>
                  <Input id="phone" type="tel" placeholder="+254..." className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us more about how you'd like to support or partner with us..." 
                    className="min-h-[120px] resize-y" 
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-xl space-y-3">
                <h4 className="font-medium text-foreground">Next Steps:</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Submit this form to initiate contact.</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> We will email or call you to coordinate the details.</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> For immediate local donations, use M-Pesa: <strong>0707893782</strong>.</li>
                </ul>
              </div>

              <Button type="submit" size="lg" className="w-full rounded-full h-14 text-lg">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
