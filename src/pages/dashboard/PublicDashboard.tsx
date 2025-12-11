import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Map,
  Search,
  Bell,
  AlertTriangle,
  Wind,
  Thermometer,
  Droplets,
  Camera,
  MapPin,
  TrendingUp,
  Shield,
  Activity,
} from "lucide-react";

const alerts = [
  { type: "Flood Warning", location: "Downtown Area", severity: "high", time: "2 hours ago" },
  { type: "Air Quality Alert", location: "Industrial Zone", severity: "medium", time: "5 hours ago" },
  { type: "Heat Advisory", location: "City Center", severity: "low", time: "1 day ago" },
];

const safetyTips = [
  "Stay indoors during peak pollution hours (2-5 PM)",
  "Use N95 masks when AQI exceeds 150",
  "Keep windows closed and use air purifiers",
  "Stay hydrated in high temperature conditions",
];

const PublicDashboard = () => {
  const [searchLocation, setSearchLocation] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Public Dashboard
            </h1>
            <p className="text-muted-foreground">Real-time environmental monitoring for your area</p>
          </div>
          
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search location..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Map Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Card */}
            <Card className="overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Map className="h-5 w-5 text-primary" />
                  Real-Time Pollution Map
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative h-[400px] bg-muted/50">
                  {/* Map Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <MapPin className="h-8 w-8 text-success" />
                      </div>
                      <p className="text-muted-foreground">Interactive map loading...</p>
                      <p className="text-sm text-muted-foreground">Your location: Downtown Area</p>
                    </div>
                  </div>
                  
                  {/* Map Legend */}
                  <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur rounded-lg p-3 shadow-lg">
                    <div className="text-xs font-semibold text-foreground mb-2">Pollution Levels</div>
                    <div className="flex gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-success" />
                        <span className="text-muted-foreground">Good</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-warning" />
                        <span className="text-muted-foreground">Moderate</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-danger" />
                        <span className="text-muted-foreground">Unhealthy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-success/10 border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind className="h-4 w-4 text-success" />
                    <span className="text-xs font-medium text-success">AQI</span>
                  </div>
                  <div className="text-2xl font-bold text-success">72</div>
                  <div className="text-xs text-success/80">Moderate</div>
                </CardContent>
              </Card>

              <Card className="bg-success/10 border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="h-4 w-4 text-success" />
                    <span className="text-xs font-medium text-success">Temp</span>
                  </div>
                  <div className="text-2xl font-bold text-success">28°C</div>
                  <div className="text-xs text-success/80">Normal</div>
                </CardContent>
              </Card>

              <Card className="bg-success/10 border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="h-4 w-4 text-success" />
                    <span className="text-xs font-medium text-success">CO₂</span>
                  </div>
                  <div className="text-2xl font-bold text-success">412</div>
                  <div className="text-xs text-success/80">ppm</div>
                </CardContent>
              </Card>

              <Card className="bg-success/10 border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-success" />
                    <span className="text-xs font-medium text-success">O₂</span>
                  </div>
                  <div className="text-2xl font-bold text-success">20.9%</div>
                  <div className="text-xs text-success/80">Normal</div>
                </CardContent>
              </Card>
            </div>

            {/* Report Hazard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Camera className="h-5 w-5 text-primary" />
                  Report Environmental Hazard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">
                    Drag and drop images/videos or click to upload
                  </p>
                  <p className="text-sm text-muted-foreground">
                    GPS location will be auto-detected • Anonymous reporting available
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nearby Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Nearby Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border ${
                      alert.severity === "high"
                        ? "bg-danger/10 border-danger/20"
                        : alert.severity === "medium"
                        ? "bg-warning/10 border-warning/20"
                        : "bg-muted border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-sm text-foreground">{alert.type}</div>
                        <div className="text-xs text-muted-foreground">{alert.location}</div>
                      </div>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-primary" />
                  Personalized Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {safetyTips.map((tip, index) => (
                    <li key={index} className="flex gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Report Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Your Report Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center text-muted-foreground py-4">
                  <p className="text-sm">No active reports</p>
                  <p className="text-xs mt-1">Submit a hazard report to track its status</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PublicDashboard;
