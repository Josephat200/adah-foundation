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
  CheckCircle2
} from "lucide-react";
import servicesImg from "@/assets/images/services.png";

const servicesList = [
  { icon: Users, title: "Gender Equality & Empowerment", desc: "Promote gender equality, challenge stereotypes, and advocate for women's rights and empowerment. Enhance education, health, and economic opportunities for girls. Support boys' education, mentorship, and emotional well-being." },
  { icon: Droplets, title: "WASH", desc: "Promote community cleanliness, sanitation, and hygiene practices, improving public health and environmental sustainability." },
  { icon: Leaf, title: "Climate-Adapted Sustainable Agriculture & Environmental Conservation", desc: "Supporting communities with eco-friendly farming techniques, renewable energy adoption, and training to boost productivity and health." },
  { icon: ShieldAlert, title: "GBV Championing", desc: "Prevent and respond to gender-based violence through advocacy, support services, and community engagement." },
  { icon: BrainCircuit, title: "Mental Health", desc: "Provide mental health support, promote awareness, and reduce stigma around mental health issues." },
  { icon: GraduationCap, title: "Academic Empowerment", desc: "Support education initiatives, provide resources, and mentor students to enhance academic performance and achieve their full potential." },
  { icon: Megaphone, title: "Leadership Advocacy", desc: "Foster and support emerging leaders, promote good governance, advocate for policies that benefit marginalized communities." },
  { icon: HeartHandshake, title: "Peace Championing", desc: "Promote peace building, conflict resolution and social cohesion, fostering a culture of tolerance and understanding." },
];

const successStories = [
  "With our Energy Hub, we aim at over 500 households to have access to reliable electricity.",
  "Youth and Children at Maraba Children's Home benefit from our Reproductive Health and Hygiene campaigns.",
  "Our tree-planting initiatives have restored hectares of degraded land in Kakamega."
];

export default function Services() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Header */}
      <section className="bg-primary py-24 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img src={servicesImg} alt="Girls with dignity kits" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight">
              Empowering Communities, Advancing Dignity, and Building a Sustainable Future
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              At The Adah Foundation, we deliver comprehensive programs that address interconnected challenges facing women, girls, youth, and communities across Kenya.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesList.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full bg-card border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-foreground mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Do It & Impact */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">How We Do It</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We implement our work through community-led partnerships, grassroots interventions, and collaborative events. This includes distributing dignity packs and hygiene resources to support girls' education; organizing environmental conservation days, tree-planting drives, and climate-resilient farming training; conducting GBV awareness campaigns, mentorship programs, and safe-space dialogues; offering mental health support sessions and peer counseling; providing scholarships, study materials, and leadership workshops; and facilitating peace-building forums.
              </p>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">Impact on Society</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Through our efforts, girls stay in school with greater confidence and dignity. Communities adopt climate-smart agriculture. Survivors of violence receive support and advocacy. Youth and women emerge as confident leaders. Overall, we foster empowered individuals, stronger families, and cohesive communities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-secondary/10 rounded-3xl p-8 md:p-12 border border-secondary/20 h-full">
                <h3 className="text-2xl font-display font-bold text-foreground mb-8">Success Stories</h3>
                <div className="space-y-6">
                  {successStories.map((story, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-1" />
                      <p className="text-lg text-foreground font-medium leading-relaxed">{story}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Access Services & CTA */}
      <section className="py-24 bg-background text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">How to Access Our Services</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Contact us at <a href="mailto:adahfoundationthe@gmail.com" className="text-primary hover:underline">adahfoundationthe@gmail.com</a> or call <a href="tel:+254707893782" className="text-primary hover:underline">+254707893782</a> / <a href="tel:+254792617355" className="text-primary hover:underline">+254792617355</a> to inquire about our programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-full text-lg h-14 px-10" asChild>
              <Link href="/donate?type=volunteer">Get Involved</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-lg h-14 px-10" asChild>
              <Link href="/donate">Support Our Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
