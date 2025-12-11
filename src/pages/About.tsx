import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, Target, Eye, Users, Zap, Globe } from "lucide-react";

const teamMembers = [
  { name: "Dr. Sarah Chen", role: "CEO & Founder", expertise: "Environmental Science" },
  { name: "James Rodriguez", role: "CTO", expertise: "AI & Machine Learning" },
  { name: "Aisha Patel", role: "Head of Operations", expertise: "Disaster Management" },
  { name: "Michael Okonkwo", role: "Lead Engineer", expertise: "IoT Systems" },
];

const milestones = [
  { year: "2022", event: "ALERTRIX founded with seed funding" },
  { year: "2023", event: "First pilot deployment in 5 cities" },
  { year: "2024", event: "Expanded to 50+ cities, 500 IoT sensors" },
  { year: "2025", event: "1M+ alerts delivered, government partnerships" },
];

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 gradient-hero">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                About ALERTRIX
              </h1>
              <p className="text-lg text-muted-foreground">
                Bridging environmental monitoring and disaster management into one unified, life-saving ecosystem.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-xl bg-card border border-border">
                <div className="p-3 rounded-lg gradient-primary inline-flex mb-4">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground">
                  To empower communities, governments, and organizations with real-time environmental intelligence and AI-driven disaster response tools, enabling proactive protection of lives and resources against environmental risks.
                </p>
              </div>

              <div className="p-8 rounded-xl bg-card border border-border">
                <div className="p-3 rounded-lg gradient-accent inline-flex mb-4">
                  <Eye className="h-6 w-6 text-accent-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground">
                  A world where every individual has access to accurate environmental data and intelligent disaster alerts, fostering a sustainable and resilient global community prepared for any environmental challenge.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Team
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A diverse team of experts in environmental science, AI, and disaster management.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member) => (
                <div key={member.name} className="p-6 rounded-xl bg-card border border-border text-center">
                  <div className="w-20 h-20 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-secondary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-1">{member.expertise}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Technology Stack
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {["AI/ML", "Blockchain", "IoT", "Cloud (AWS/Azure)", "React", "Node.js", "PostgreSQL", "Twilio API"].map((tech) => (
                <div key={tech} className="px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Journey
              </h2>
            </div>

            <div className="max-w-2xl mx-auto">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                      {milestone.year.slice(-2)}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pt-3">
                    <div className="font-display font-bold text-foreground">{milestone.year}</div>
                    <p className="text-muted-foreground">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
