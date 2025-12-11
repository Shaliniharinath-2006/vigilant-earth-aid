import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LegalCaseCard } from "@/components/legal/LegalCaseCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Users, FileCheck, MessageSquare, Share2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export default function NGODashboard() {
  const [cases, setCases] = useState<any[]>([]);

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    const { data } = await supabase
      .from("legal_cases")
      .select("*")
      .in("status", ["pending", "under_review"])
      .order("created_at", { ascending: false });
    if (data) setCases(data);
  };

  const volunteers = [
    { name: "Priya Sharma", role: "Field Coordinator", status: "active", tasks: 5 },
    { name: "Rahul Verma", role: "Medical Support", status: "active", tasks: 3 },
    { name: "Anita Patel", role: "Communications", status: "away", tasks: 2 },
    { name: "Vikram Singh", role: "Logistics", status: "active", tasks: 7 },
  ];

  const awarenessTemplates = [
    { title: "Pollution Alert Poster", type: "Image", downloads: 234 },
    { title: "Flood Safety Guide", type: "PDF", downloads: 567 },
    { title: "Emergency Contacts Card", type: "Image", downloads: 890 },
    { title: "First Aid Basics", type: "Video", downloads: 123 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Heart className="h-8 w-8 text-primary" />
            NGO Dashboard
          </h1>
          <p className="text-muted-foreground">Manage cases, volunteers, and community outreach</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileCheck className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Cases to Review</span>
              </div>
              <div className="text-2xl font-bold">{cases.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-success" />
                <span className="text-xs text-muted-foreground">Active Volunteers</span>
              </div>
              <div className="text-2xl font-bold text-success">
                {volunteers.filter((v) => v.status === "active").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Pending Messages</span>
              </div>
              <div className="text-2xl font-bold">12</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Share2 className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Content Shared</span>
              </div>
              <div className="text-2xl font-bold">1.8K</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="cases">
          <TabsList>
            <TabsTrigger value="cases">Case Review</TabsTrigger>
            <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
            <TabsTrigger value="awareness">Awareness Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="cases" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {cases.map((case_) => (
                <LegalCaseCard key={case_.id} case_={case_} onVoteChange={fetchCases} />
              ))}
              {cases.length === 0 && (
                <div className="col-span-2 text-center py-12 text-muted-foreground">
                  <FileCheck className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>All cases have been reviewed</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="volunteers" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {volunteers.map((volunteer) => (
                <Card key={volunteer.name}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{volunteer.name}</h3>
                          <p className="text-sm text-muted-foreground">{volunteer.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={
                            volunteer.status === "active"
                              ? "bg-success/20 text-success"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          {volunteer.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {volunteer.tasks} active tasks
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="awareness" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {awarenessTemplates.map((template) => (
                <Card key={template.title} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="h-24 bg-muted rounded-lg mb-3 flex items-center justify-center">
                      <Share2 className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-sm">{template.title}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="outline">{template.type}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {template.downloads} downloads
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
