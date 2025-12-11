import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { InteractiveMap } from "@/components/map/InteractiveMap";
import { SMSNotification } from "@/components/notifications/SMSNotification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, AlertTriangle, MapPin, Clock, CheckCircle, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export default function ResponderDashboard() {
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    const { data } = await supabase
      .from("alerts")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });
    if (data) setAlerts(data);
  };

  const mockAlerts = [
    {
      id: "1",
      title: "Flood Emergency",
      location: "Downtown River Area",
      severity: "critical",
      type: "flood",
      time: "15 mins ago",
      assigned: true,
    },
    {
      id: "2",
      title: "Chemical Spill",
      location: "Industrial Zone B",
      severity: "high",
      type: "chemical",
      time: "45 mins ago",
      assigned: false,
    },
    {
      id: "3",
      title: "Fire Outbreak",
      location: "Warehouse District",
      severity: "high",
      type: "fire",
      time: "1 hour ago",
      assigned: true,
    },
  ];

  const dispatchTeams = [
    { name: "Alpha Team", members: 8, status: "deployed", location: "Downtown" },
    { name: "Beta Team", members: 6, status: "standby", location: "Base" },
    { name: "Medical Unit 1", members: 4, status: "deployed", location: "Industrial Zone" },
    { name: "Rescue Squad", members: 10, status: "standby", location: "Base" },
  ];

  const activeAlerts = alerts.length > 0 ? alerts : mockAlerts;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Stethoscope className="h-8 w-8 text-danger" />
            First Responder Dashboard
          </h1>
          <p className="text-muted-foreground">Emergency response and dispatch management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-danger/10 border-danger/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-danger" />
                <span className="text-xs text-danger">Active Emergencies</span>
              </div>
              <div className="text-2xl font-bold text-danger">{activeAlerts.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Teams Deployed</span>
              </div>
              <div className="text-2xl font-bold">
                {dispatchTeams.filter((t) => t.status === "deployed").length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-success/10 border-success/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-xs text-success">Resolved Today</span>
              </div>
              <div className="text-2xl font-bold text-success">8</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Avg Response</span>
              </div>
              <div className="text-2xl font-bold">12 min</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Active Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-danger" />
                Active Emergencies
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeAlerts.map((alert: any) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border ${
                    alert.severity === "critical"
                      ? "bg-danger/10 border-danger/30 animate-pulse"
                      : alert.severity === "high"
                      ? "bg-danger/10 border-danger/20"
                      : "bg-warning/10 border-warning/20"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold">{alert.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {alert.location}
                      </div>
                    </div>
                    <Badge
                      className={
                        alert.severity === "critical"
                          ? "bg-danger text-danger-foreground"
                          : "bg-danger/20 text-danger"
                      }
                    >
                      {alert.severity}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                    <Button
                      size="sm"
                      variant={alert.assigned ? "outline" : "danger"}
                    >
                      {alert.assigned ? "View Details" : "Respond Now"}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Dispatch Map */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Dispatch Map
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <InteractiveMap height="350px" />
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Team Status */}
          <Card>
            <CardHeader>
              <CardTitle>Team Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dispatchTeams.map((team) => (
                <div
                  key={team.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        team.status === "deployed" ? "bg-success/20" : "bg-muted"
                      }`}
                    >
                      <Users
                        className={`h-5 w-5 ${
                          team.status === "deployed" ? "text-success" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-medium">{team.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {team.members} members • {team.location}
                      </p>
                    </div>
                  </div>
                  <Badge
                    className={
                      team.status === "deployed"
                        ? "bg-success/20 text-success"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {team.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* SMS Alert System */}
          <SMSNotification />
        </div>
      </div>
    </DashboardLayout>
  );
}
