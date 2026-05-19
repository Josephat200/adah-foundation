import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar, ArrowUpRight } from "lucide-react";
import newsImg from "@/assets/images/news.png";

export default function News() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Header */}
      <section className="bg-card py-20 border-b border-border text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground mb-6">
              News & Events
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Your gateway to everything happening at The Adah Foundation. From updates on our programs to upcoming events and success stories, stay connected with our mission to create inclusive and more sustainable communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-primary font-medium mb-6">
              <span className="uppercase tracking-wider text-sm">Feature Story</span>
              <div className="w-12 h-[1px] bg-primary"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-4">
                    Community Empowerment and Environmental Conservation Day at Nyalunya
                  </h2>
                  <div className="flex items-center text-muted-foreground gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>December 27, 2025</span>
                  </div>
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
                  <p className="text-foreground font-medium text-xl leading-relaxed">
                    On 27th December 2025, The Adah Foundation, in partnership with the Nyakach Environmental Club, conducted a Community Empowerment and Environmental Conservation Day at Nyalunya Primary School. The event honoured Kante's late mother, celebrating her legacy through service, environmental stewardship, and community empowerment.
                  </p>

                  <h3 className="text-foreground font-display font-bold mt-8 mb-4">What We Did</h3>
                  <ul className="space-y-3 list-none pl-0">
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Tree Planting:</strong> Led by the Nyakach Environmental Club with students and community members.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Health Talk & Awareness Session:</strong> Focusing on hygiene, menstrual health, and general wellbeing.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Distribution of Sanitary Towels:</strong> To support menstrual hygiene and reduce period-related school absenteeism.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Friendly Ball Games:</strong> To promote teamwork, physical fitness, and social cohesion.</li>
                  </ul>

                  <h3 className="text-foreground font-display font-bold mt-8 mb-4">How We Helped</h3>
                  <ul className="space-y-3 list-none pl-0">
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Donations:</strong> Provided much-needed supplies for health talks and dignity kits distribution.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Health Education:</strong> Offered guidance on hygiene practices and wellness.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">•</span> <strong>Engagement:</strong> Spent time with adolescents, fostering connection and encouraging them to pursue their dreams.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-8 lg:sticky lg:top-32">
                <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                  <img src={newsImg} alt="Kids playing ball outdoors" className="w-full h-full object-cover" />
                </div>
                
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-display font-bold text-foreground mb-4">Impact on the Community</h3>
                    <p className="text-muted-foreground leading-relaxed italic border-l-4 border-primary pl-4">
                      "Through this collaborative event at Nyalunya Primary School, participants experienced transformative learning and practical engagement — raising awareness on environmental conservation and climate action, delivering enhanced knowledge on health and menstrual health, and increasing dignity and confidence among school-going girls."
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Looking Ahead & CTA */}
      <section className="py-24 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">Looking Ahead</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              The Adah Foundation is committed to scaling up our integrated impact across more schools and communities. We plan to reach even more girls by providing additional dignity kits, expand tree-planting drives, and conduct regular health and hygiene talks.
            </p>
            
            <div className="bg-background rounded-3xl p-10 border border-border shadow-sm">
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Partner With Us</h3>
              <p className="text-lg text-muted-foreground mb-8">
                We invite well-wishers, partners, donors, and like-minded organizations to join us — reach out to The Adah Foundation to partner with us.
              </p>
              <Button size="lg" className="rounded-full text-lg h-14 px-10" asChild>
                <Link href="/donate">Support This Mission <ArrowUpRight className="w-5 h-5 ml-2" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
