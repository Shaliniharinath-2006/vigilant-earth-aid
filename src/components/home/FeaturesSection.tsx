import { Users, Building2, Scale, Microscope, Heart, Shield, Brain, MapPin, Bell } from "lucide-react";
import { Link } from "react-router-dom";

const userFeatures = [
  {
    icon: Users,
    title: "Public Dashboard",
    description: "Real-time pollution maps, personalized safety tips, and report environmental hazards.",
    href: "/dashboard/public",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Building2,
    title: "Government Officials",
    description: "Comprehensive monitoring, AI-powered analytics, and resource allocation tools.",
    href: "/dashboard/government",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Shield,
    title: "Social Activists",
    description: "Verified reports feed, volunteer management, and community awareness tools.",
    href: "/dashboard/activists",
    color: "bg-success/10 text-success",
  },
  {
    icon: Scale,
    title: "Legal Authorities",
    description: "Case evidence repository, blockchain verification, and filing tools.",
    href: "/dashboard/legal",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: Microscope,
    title: "Researchers Portal",
    description: "Clean datasets, API access, and pollution trend analysis tools.",
    href: "/dashboard/researchers",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Heart,
    title: "Donor Portal",
    description: "Transparent donations with blockchain tracking and impact reports.",
    href: "/dashboard/donors",
    color: "bg-danger/10 text-danger",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tailored Solutions for Every Stakeholder
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Role-specific dashboards designed to empower citizens, officials, activists, and researchers alike.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userFeatures.map((feature) => (
            <Link
              key={feature.title}
              to={feature.href}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-lg ${feature.color} mb-4`}>
                <feature.icon className="h-6 w-6" />
              </div>
              
              <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
