import { Target, Heart, Users } from "lucide-react";

const algorithms = [
  {
    icon: Target,
    title: "IPM",
    fullName: "Impact-Outcome Prediction Matching",
    description: "Predicts which resources or donations create the greatest health and social impact for recipients, ensuring optimal resource allocation.",
    color: "border-l-primary",
  },
  {
    icon: Heart,
    title: "MPTA",
    fullName: "Medical-Priority Triage Allocation",
    description: "Prioritizes medical assistance based on urgency, vulnerability, and the potential to prevent widespread health issues.",
    color: "border-l-danger",
  },
  {
    icon: Users,
    title: "DMOA",
    fullName: "Donor Motivation-Outcome Alignment",
    description: "Connects donors with beneficiary needs that align with their motivations, enhancing trust and transparency.",
    color: "border-l-accent",
  },
];

export function AlgorithmsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Intelligent Disaster Management Algorithms
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our proprietary AI algorithms ensure efficient resource distribution, minimize aid duplication, and deliver help where it's needed most.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {algorithms.map((algo) => (
            <div
              key={algo.title}
              className={`p-6 rounded-xl bg-card border border-border border-l-4 ${algo.color} hover:shadow-lg transition-all`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-muted">
                  <algo.icon className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-foreground">{algo.title}</div>
                </div>
              </div>
              
              <div className="text-sm font-medium text-primary mb-3">{algo.fullName}</div>
              
              <p className="text-sm text-muted-foreground">
                {algo.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
