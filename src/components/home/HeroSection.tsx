import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Map, Shield, Zap } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8 animate-fade-in">
            <Shield className="h-4 w-4" />
            <span>Powered by AI & IoT Technology</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            AI-Powered Environmental Alerts & 
            <span className="text-gradient"> Disaster Management</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Real-time pollution monitoring, predictive alerts, and intelligent aid coordination. 
            Empowering communities to take proactive measures against environmental risks.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" asChild>
              <Link to="/dashboard/public">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/dashboard/public">
                <Map className="h-5 w-5" />
                View Live Map
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/50 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-foreground font-display">500+</div>
              <div className="text-sm text-muted-foreground mt-1">IoT Sensors Active</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-foreground font-display">1M+</div>
              <div className="text-sm text-muted-foreground mt-1">Alerts Delivered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-foreground font-display">50+</div>
              <div className="text-sm text-muted-foreground mt-1">Cities Covered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
