import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { InteractiveMap } from "@/components/map/InteractiveMap";
import { LegalCaseCard } from "@/components/legal/LegalCaseCard";
import { CreateCaseDialog } from "@/components/legal/CreateCaseDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Bell,
  AlertTriangle,
  Wind,
  Thermometer,
  Droplets,
  Activity,
  Camera,
  Shield,
  TrendingUp,
  Scale,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export default function PublicDashboardNew() {
  const { user } = useAuth();
  const [searchLocation, setSearchLocation] = useState("");
  const [cases, setCases] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchCases();
    fetchAlerts();
  }, []);

  const fetchCases = async () => {
    const { data } = await supabase
      .from("legal_cases")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5);
    if (data) setCases(data);
  };

  const fetchAlerts = async () => {
    const { data } = await supabase
      .from("alerts")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(5);
    if (data) setAlerts(data);
  };

  const mockAlerts = [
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

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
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

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="map">Live Map</TabsTrigger>
          <TabsTrigger value="legal">Legal Aid</TabsTrigger>
          <TabsTrigger value="report">Report Issue</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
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

              {/* Map Preview */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Real-Time Pollution Map</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <InteractiveMap height="300px" />
                </CardContent>
              </Card>

              {/* Recent Legal Cases */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Scale className="h-5 w-5 text-primary" />
                    Recent Legal Cases
                  </CardTitle>
                  <CreateCaseDialog onCaseCreated={fetchCases} />
                </CardHeader>
                <CardContent>
                  {cases.length > 0 ? (
                    <div className="space-y-4">
                      {cases.slice(0, 3).map((case_) => (
                        <LegalCaseCard key={case_.id} case_={case_} onVoteChange={fetchCases} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Scale className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No cases reported yet</p>
                      <p className="text-sm">Be the first to report an environmental issue</p>
                    </div>
                  )}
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
                  {(alerts.length > 0 ? alerts : mockAlerts).map((alert: any, index) => (
                    <div
                      key={alert.id || index}
                      className={`p-3 rounded-lg border ${
                        (alert.severity || "medium") === "high"
                          ? "bg-danger/10 border-danger/20"
                          : (alert.severity || "medium") === "medium"
                          ? "bg-warning/10 border-warning/20"
                          : "bg-muted border-border"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-medium text-sm text-foreground">
                            {alert.title || alert.type}
                          </div>
                          <div className="text-xs text-muted-foreground">{alert.location}</div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {alert.time || new Date(alert.created_at).toLocaleDateString()}
                        </span>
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
                    Safety Tips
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
                    Your Reports
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {user ? (
                    <div className="text-center text-muted-foreground py-4">
                      <p className="text-sm">No active reports</p>
                      <p className="text-xs mt-1">Submit a report to track its status</p>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground py-4">
                      <p className="text-sm">Sign in to view your reports</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="map">
          <Card>
            <CardContent className="p-4">
              <InteractiveMap height="600px" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="legal">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Community Legal Cases</h2>
            <CreateCaseDialog onCaseCreated={fetchCases} />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {cases.map((case_) => (
              <LegalCaseCard key={case_.id} case_={case_} onVoteChange={fetchCases} />
            ))}
            {cases.length === 0 && (
              <div className="col-span-2 text-center py-12 text-muted-foreground">
                <Scale className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No cases reported yet</p>
                <p className="text-sm">Be the first to report an environmental or legal issue</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="report">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-primary" />
                Report Environmental Hazard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-2">
                  Drag and drop images/videos or click to upload
                </p>
                <p className="text-sm text-muted-foreground">
                  GPS location will be auto-detected • Anonymous reporting available
                </p>
                <div className="mt-6">
                  <CreateCaseDialog onCaseCreated={fetchCases} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
