import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { InteractiveMap } from "@/components/map/InteractiveMap";
import { LegalCaseCard } from "@/components/legal/LegalCaseCard";
import { SMSNotification } from "@/components/notifications/SMSNotification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Building2,
  Users,
  AlertTriangle,
  FileCheck,
  TrendingUp,
  Package,
  MapPin,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export default function GovernmentDashboard() {
  const [cases, setCases] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalCases: 0,
    pendingCases: 0,
    resolvedCases: 0,
    activeAlerts: 0,
  });

  useEffect(() => {
    fetchCases();
    fetchStats();
  }, []);

  const fetchCases = async () => {
    const { data } = await supabase
      .from("legal_cases")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setCases(data);
  };

  const fetchStats = async () => {
    const { data: allCases } = await supabase.from("legal_cases").select("status");
    const { data: alerts } = await supabase.from("alerts").select("id").eq("is_active", true);
    
    if (allCases) {
      setStats({
        totalCases: allCases.length,
        pendingCases: allCases.filter((c) => c.status === "pending" || c.status === "under_review").length,
        resolvedCases: allCases.filter((c) => c.status === "resolved" || c.status === "filed").length,
        activeAlerts: alerts?.length || 0,
      });
    }
  };

  const resourceData = [
    { name: "Emergency Shelters", current: 45, total: 60, status: "good" },
    { name: "Medical Kits", current: 380, total: 500, status: "moderate" },
    { name: "Water Supplies (L)", current: 8500, total: 10000, status: "good" },
    { name: "Food Packets", current: 1200, total: 5000, status: "low" },
    { name: "Rescue Teams", current: 12, total: 15, status: "good" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            Government Dashboard
          </h1>
          <p className="text-muted-foreground">Comprehensive monitoring and resource management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileCheck className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Total Cases</span>
              </div>
              <div className="text-2xl font-bold">{stats.totalCases}</div>
            </CardContent>
          </Card>
          <Card className="bg-warning/10 border-warning/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span className="text-xs text-warning">Pending Review</span>
              </div>
              <div className="text-2xl font-bold text-warning">{stats.pendingCases}</div>
            </CardContent>
          </Card>
          <Card className="bg-success/10 border-success/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-success" />
                <span className="text-xs text-success">Resolved</span>
              </div>
              <div className="text-2xl font-bold text-success">{stats.resolvedCases}</div>
            </CardContent>
          </Card>
          <Card className="bg-danger/10 border-danger/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-danger" />
                <span className="text-xs text-danger">Active Alerts</span>
              </div>
              <div className="text-2xl font-bold text-danger">{stats.activeAlerts}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="monitoring">
          <TabsList>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
            <TabsTrigger value="cases">Case Management</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="alerts">Alert System</TabsTrigger>
          </TabsList>

          <TabsContent value="monitoring" className="space-y-6 mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Live Monitoring Map
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <InteractiveMap height="400px" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    Resource Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {resourceData.map((resource) => (
                    <div key={resource.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{resource.name}</span>
                        <span className="text-muted-foreground">
                          {resource.current} / {resource.total}
                        </span>
                      </div>
                      <Progress
                        value={(resource.current / resource.total) * 100}
                        className={`h-2 ${
                          resource.status === "low"
                            ? "[&>div]:bg-danger"
                            : resource.status === "moderate"
                            ? "[&>div]:bg-warning"
                            : ""
                        }`}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="cases" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {cases.map((case_) => (
                <LegalCaseCard key={case_.id} case_={case_} onVoteChange={fetchCases} />
              ))}
              {cases.length === 0 && (
                <div className="col-span-2 text-center py-12 text-muted-foreground">
                  <FileCheck className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>No cases to review</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {resourceData.map((resource) => (
                <Card key={resource.name}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">{resource.name}</h3>
                      <Badge
                        className={
                          resource.status === "low"
                            ? "bg-danger/20 text-danger"
                            : resource.status === "moderate"
                            ? "bg-warning/20 text-warning"
                            : "bg-success/20 text-success"
                        }
                      >
                        {resource.status}
                      </Badge>
                    </div>
                    <div className="text-3xl font-bold mb-2">{resource.current}</div>
                    <Progress value={(resource.current / resource.total) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {Math.round((resource.current / resource.total) * 100)}% capacity
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <SMSNotification />
              <Card>
                <CardHeader>
                  <CardTitle>Active Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No active alerts</p>
                    <p className="text-sm">Create a new alert using the SMS system</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
