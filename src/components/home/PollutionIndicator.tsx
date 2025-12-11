import { Wind, Thermometer, Gauge, Droplets } from "lucide-react";

const pollutionData = [
  { 
    label: "AQI", 
    value: "72", 
    status: "moderate",
    icon: Wind,
    description: "Air Quality Index"
  },
  { 
    label: "CO₂", 
    value: "412", 
    unit: "ppm",
    status: "safe",
    icon: Droplets,
    description: "Carbon Dioxide"
  },
  { 
    label: "Temp", 
    value: "28", 
    unit: "°C",
    status: "safe",
    icon: Thermometer,
    description: "Temperature"
  },
  { 
    label: "Pressure", 
    value: "1013", 
    unit: "hPa",
    status: "safe",
    icon: Gauge,
    description: "Atmospheric Pressure"
  },
];

const statusColors = {
  safe: "bg-success/10 text-success border-success/20",
  moderate: "bg-warning/10 text-warning border-warning/20",
  danger: "bg-danger/10 text-danger border-danger/20",
};

const statusDots = {
  safe: "bg-success",
  moderate: "bg-warning",
  danger: "bg-danger",
};

export function PollutionIndicator() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quick Pollution Indicator
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-time environmental data from your current location, powered by our IoT sensor network.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {pollutionData.map((item) => (
            <div
              key={item.label}
              className={`relative p-6 rounded-xl border ${statusColors[item.status as keyof typeof statusColors]} transition-all hover:scale-[1.02] hover:shadow-lg`}
            >
              <div className="flex items-center justify-between mb-4">
                <item.icon className="h-6 w-6 opacity-70" />
                <div className={`h-2 w-2 rounded-full ${statusDots[item.status as keyof typeof statusDots]} animate-pulse`} />
              </div>
              
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold font-display">
                  {item.value}
                  {item.unit && <span className="text-lg font-normal ml-1">{item.unit}</span>}
                </div>
                <div className="text-sm opacity-80">{item.description}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-success" />
            <span className="text-muted-foreground">Safe</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-warning" />
            <span className="text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-danger" />
            <span className="text-muted-foreground">Danger</span>
          </div>
        </div>
      </div>
    </section>
  );
}
