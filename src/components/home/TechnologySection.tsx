import { Brain, Cpu, Shield, Globe, Zap, Database } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Advanced algorithms for pollution prediction, disaster response optimization, and resource allocation.",
  },
  {
    icon: Cpu,
    title: "IoT Sensor Network",
    description: "500+ sensors measuring CO₂, CO, O₂, temperature, and pressure in real-time.",
  },
  {
    icon: Shield,
    title: "Blockchain Verification",
    description: "Immutable evidence storage ensuring data integrity for legal proceedings.",
  },
  {
    icon: Globe,
    title: "Cloud Infrastructure",
    description: "Scalable AWS/Azure deployment for reliable, high-availability services.",
  },
  {
    icon: Zap,
    title: "Real-time Alerts",
    description: "Instant notifications via SMS, email, and app using Twilio integration.",
  },
  {
    icon: Database,
    title: "Big Data Analytics",
    description: "Processing millions of data points for actionable environmental insights.",
  },
];

export function TechnologySection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why ALERTRIX?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built on cutting-edge technology to deliver reliable environmental monitoring and disaster response.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={tech.title}
              className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:shadow-md transition-all"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg gradient-primary">
                  <tech.icon className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {tech.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
