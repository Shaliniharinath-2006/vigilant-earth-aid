import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AIPredictions } from "@/components/ai/AIPredictions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Microscope, Download, Database, FileJson, BarChart3 } from "lucide-react";

export default function ResearcherDashboard() {
  const datasets = [
    {
      name: "Air Quality Index (2020-2024)",
      format: "CSV",
      size: "45 MB",
      records: "2.3M",
      updated: "2 days ago",
    },
    {
      name: "Flood Events Database",
      format: "JSON",
      size: "12 MB",
      records: "45K",
      updated: "1 week ago",
    },
    {
      name: "Industrial Emissions Data",
      format: "CSV",
      size: "78 MB",
      records: "890K",
      updated: "3 days ago",
    },
    {
      name: "Climate Patterns Analysis",
      format: "JSON",
      size: "156 MB",
      records: "1.2M",
      updated: "1 day ago",
    },
  ];

  const apiEndpoints = [
    { endpoint: "/api/v1/aqi", description: "Real-time AQI data", rate: "1000/day" },
    { endpoint: "/api/v1/alerts", description: "Active environmental alerts", rate: "500/day" },
    { endpoint: "/api/v1/historical", description: "Historical data queries", rate: "100/day" },
    { endpoint: "/api/v1/predictions", description: "AI prediction models", rate: "50/day" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Microscope className="h-8 w-8 text-primary" />
            Researcher Portal
          </h1>
          <p className="text-muted-foreground">Access datasets, AI predictions, and API documentation</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Database className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Datasets Available</span>
              </div>
              <div className="text-2xl font-bold">{datasets.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Total Records</span>
              </div>
              <div className="text-2xl font-bold">4.4M+</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileJson className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">API Endpoints</span>
              </div>
              <div className="text-2xl font-bold">{apiEndpoints.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Download className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Downloads Today</span>
              </div>
              <div className="text-2xl font-bold">127</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="predictions">
          <TabsList>
            <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
            <TabsTrigger value="datasets">Datasets</TabsTrigger>
            <TabsTrigger value="api">API Documentation</TabsTrigger>
          </TabsList>

          <TabsContent value="predictions" className="mt-6">
            <AIPredictions />
          </TabsContent>

          <TabsContent value="datasets" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {datasets.map((dataset) => (
                <Card key={dataset.name}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold">{dataset.name}</h3>
                        <p className="text-sm text-muted-foreground">Updated {dataset.updated}</p>
                      </div>
                      <Badge variant="outline">{dataset.format}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <span className="text-muted-foreground">Size: </span>
                        <span className="font-medium">{dataset.size}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Records: </span>
                        <span className="font-medium">{dataset.records}</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full gap-2">
                      <Download className="h-4 w-4" />
                      Download Dataset
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="api" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {apiEndpoints.map((api) => (
                    <div
                      key={api.endpoint}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                    >
                      <div>
                        <code className="text-sm font-mono text-primary">{api.endpoint}</code>
                        <p className="text-sm text-muted-foreground mt-1">{api.description}</p>
                      </div>
                      <Badge variant="outline">Rate: {api.rate}</Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-lg bg-secondary/50">
                  <h4 className="font-semibold mb-2">Quick Start</h4>
                  <code className="block text-sm bg-background p-3 rounded border">
                    curl -X GET "https://api.alertrix.com/v1/aqi?location=delhi" \<br />
                    &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY"
                  </code>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
