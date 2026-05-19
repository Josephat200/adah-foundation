import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight, 
  Users, 
  Droplets, 
  Leaf, 
  ShieldAlert, 
  BrainCircuit, 
  GraduationCap, 
  Megaphone, 
  HeartHandshake,
  TreePine,
  Package
} from "lucide-react";
import heroImg from "@/assets/images/hero.png";

const services = [
  { icon: Users, title: "Gender Equality & Empowerment", desc: "Promote gender equality, challenge stereotypes, and advocate for women's rights." },
  { icon: Droplets, title: "WASH", desc: "Promote community cleanliness, sanitation, and hygiene practices." },
  { icon: Leaf, title: "Climate-Adapted Agriculture", desc: "Eco-friendly farming techniques and environmental conservation." },
  { icon: ShieldAlert, title: "GBV Championing", desc: "Prevent and respond to gender-based violence through advocacy." },
  { icon: BrainCircuit, title: "Mental Health", desc: "Provide mental health support and reduce stigma around mental health issues." },
  { icon: GraduationCap, title: "Academic Empowerment", desc: "Support education initiatives and mentor students to achieve their full potential." },
  { icon: Megaphone, title: "Leadership Advocacy", desc: "Foster emerging leaders and advocate for marginalized communities." },
  { icon: HeartHandshake, title: "Peace Championing", desc: "Promote peace building, conflict resolution and social cohesion." },
];

const stats = [
  { icon: TreePine, value: "500+", label: "Trees Planted" },
  { icon: Package, value: "50+", label: "Girls Supported with Dignity Kits" },
  { icon: HeartHandshake, value: "15+", label: "Communities Empowered" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Youth planting trees together" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 dark:from-background dark:via-background/90 dark:to-background/50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                Grassroots Action in Kisumu, Kenya
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-foreground mb-6 leading-[1.1]">
                Together For A <br/><span className="text-primary">Better Tomorrow.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                A society where communities thrive, individuals reach their full potential, and the environment is preserved for future generations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full text-base h-14 px-8" asChild>
                  <Link href="/donate">Support Our Mission</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full text-base h-14 px-8 bg-background/50 backdrop-blur-sm" asChild>
                  <Link href="/about">Learn More About Us</Link>
                </Button>
                <Button size="lg" variant="ghost" className="rounded-full text-base h-14 px-8 bg-background/50 backdrop-blur-sm" asChild>
                  <Link href="/donate?type=partner">Partner with Us</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-semibold mb-8 text-foreground">
              Empowering Youth, Women & Communities
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium">
              The Adah Foundation is a youth-led community based organisation dedicated to preventing gender-based violence and empowering women and young people through advocacy, education, grassroots action and fostering sustainable developments through holistic initiatives that uplift the society as a whole.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Our Key Services</h2>
            <p className="text-lg text-muted-foreground">Comprehensive programs addressing interconnected challenges facing communities across Kenya.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-grow">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6">
                  <stat.icon className="w-10 h-10 text-secondary" />
                </div>
                <div className="text-5xl md:text-6xl font-display font-bold text-secondary mb-4">{stat.value}</div>
                <div className="text-xl font-medium text-primary-foreground/90 max-w-[200px]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships & Team */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">Partnerships & Collaborations</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The Adah Foundation collaborates with local governments, international NGOs, and private institutions to amplify its impact and reach. Through partnerships, outreach programs and acts of service, we strive to build hope and inspire change — Together For A Better Tomorrow.
              </p>
              <div className="p-6 bg-muted rounded-2xl border border-border">
                <p className="font-medium text-foreground mb-2">For partnership, support or joining, reach out to us on WhatsApp:</p>
                <a href="https://wa.me/254707893782" className="text-xl font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-2">
                  0707893782 <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-background rounded-3xl p-8 md:p-12 border border-border shadow-sm"
            >
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Led by Passionate Youth</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Led by a team of passionate and dedicated youths and professionals in GBV, Water Sanitation and Hygiene (WaSH), Advocacy, and environmental sciences, our work reflects dedication, expertise, and a drive for sustainable change.
              </p>
              <Button size="lg" className="rounded-full w-full sm:w-auto" asChild>
                <Link href="/about">Meet Our Team <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-32 bg-secondary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.05)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">Support Our Mission</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Your contribution can make a difference. Help us empower communities and protect our planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="rounded-full text-lg h-14 px-10" asChild>
                <Link href="/donate">Donate Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-lg h-14 px-10 bg-background" asChild>
                <Link href="/donate?type=volunteer">Volunteer with Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
