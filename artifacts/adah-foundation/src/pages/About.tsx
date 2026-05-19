import { Link } from "wouter";
import { motion } from "framer-motion";
import { Target, Lightbulb, Scale, Sprout, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import aboutImg from "@/assets/images/about.png";

const values = [
  { icon: Scale, title: "Equity and Inclusion", desc: "Commitment to ensuring access to resources and opportunities for all, regardless of gender, race, or socioeconomic background." },
  { icon: Sprout, title: "Sustainability", desc: "Advocacy for practices and policies that protect the environment and promote the responsible use of natural resources." },
  { icon: Target, title: "Empowerment", desc: "Supporting individuals and communities to become self-reliant and active participants in their development journey." },
  { icon: Lightbulb, title: "Innovation", desc: "Leveraging cutting-edge solutions in healthcare, agriculture, and green energy to address community challenges." },
  { icon: Heart, title: "Compassion and Empathy", desc: "We approach our work with understanding and respect for every individual and community we serve." },
];

const team = [
  { role: "Chief Executive Officer (CEO)", desc: "Visionary leader. Oversees overall strategy, partnerships, and operations. Primary spokesperson. Also serves as Fundraiser and Donor Compliance focal person." },
  { role: "Chairperson & MEAL Lead", desc: "Chairs all management meetings. Designs and implements systems to monitor program outcomes and evaluate effectiveness. Provides data-driven insights." },
  { role: "Programs Manager", desc: "Leads planning, implementation, and management of all organizational programs. Ensures alignment with mission." },
  { role: "Finance and Procurement Lead", desc: "Ensures sound financial management, budgeting, and reporting. Oversees procurement processes." },
  { role: "Communications Lead", desc: "Develops and executes communication strategies. Acts as secretary to the Management Team." },
];

export default function About() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Header */}
      <section className="bg-card py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground mb-6">
                About The Adah Foundation
              </h1>
              <p className="text-xl text-primary font-medium mb-6">Together For A Better Tomorrow</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Welcome to The Adah Foundation (TAF), a dedicated youth-led community based organization (CBO) dedicated to preventing gender-based violence and empowering women and young people through advocacy, education, grassroots action and fostering sustainable developments through holistic initiatives that uplift the society as a whole.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-xl aspect-video lg:aspect-4/3"
            >
              <img src={aboutImg} alt="Community meeting in Kenya" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-primary/5 rounded-3xl p-10 border border-primary/10"
            >
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Our Mission</h2>
              <p className="text-xl text-foreground leading-relaxed">
                To Empower communities, promoting inclusivity, and fostering sustainable development through holistic initiatives that uplift the girl child, boy child, and society as a whole.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-secondary/10 rounded-3xl p-10 border border-secondary/20"
            >
              <h2 className="text-3xl font-display font-bold text-secondary-foreground mb-6">Our Vision</h2>
              <p className="text-xl text-foreground leading-relaxed">
                A society where communities thrive, individuals reach their full potential, and the environment is preserved for future generations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Our Core Values</h2>
            <p className="text-lg text-muted-foreground">The principles that guide our work and shape our culture.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={index === 3 ? "lg:col-start-2 lg:col-span-1 lg:-ml-[50%] lg:w-[200%]" : ""}
              >
                <Card className="h-full bg-background border-border/50 hover:border-primary/30 transition-colors">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                      <value.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Organization & Team */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Our Leadership</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Adah Foundation is driven by a dedicated and dynamic leadership team committed to achieving our mission of empowering communities and promoting sustainable development. The structure of our leadership ensures strategic direction, operational efficiency, and accountability at all levels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.role}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full bg-card border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded bg-secondary/20 flex items-center justify-center text-secondary-foreground mb-4">
                      <span className="font-display font-bold">{index + 1}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-foreground mb-3">{member.role}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to make an impact?</h2>
          <p className="text-xl mb-10 text-primary-foreground/90">Join us in our mission to empower communities and protect our environment.</p>
          <Button size="lg" variant="secondary" className="rounded-full text-lg h-14 px-10" asChild>
            <Link href="/donate">Get Involved <ArrowRight className="w-5 h-5 ml-2" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
