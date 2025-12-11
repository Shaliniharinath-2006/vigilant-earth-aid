import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, TrendingUp, AlertTriangle, Droplets, Wind, Thermometer, RefreshCw, Loader2 } from "lucide-react";

interface Prediction {
  category: string;
  prediction: string;
  confidence: number;
  trend: "up" | "down" | "stable";
  timeframe: string;
  risk: "low" | "medium" | "high";
}

export function AIPredictions() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

  const [predictions, setPredictions] = useState<Prediction[]>([
    {
      category: "Air Quality",
      prediction: "AQI expected to rise to 120-140 range in the next 48 hours due to weather patterns",
      confidence: 87,
      trend: "up",
      timeframe: "48 hours",
      risk: "medium",
    },
    {
      category: "Flood Risk",
      prediction: "Moderate flood risk in low-lying areas. Rainfall expected: 45-60mm over 3 days",
      confidence: 72,
      trend: "up",
      timeframe: "72 hours",
      risk: "medium",
    },
    {
      category: "Temperature",
      prediction: "Heat wave likely next week. Max temperatures could reach 42°C",
      confidence: 91,
      trend: "up",
      timeframe: "7 days",
      risk: "high",
    },
    {
      category: "Industrial Emissions",
      prediction: "CO₂ levels stable. No significant spike expected from industrial zones",
      confidence: 85,
      trend: "stable",
      timeframe: "24 hours",
      risk: "low",
    },
  ]);

  const disasterPredictions = [
    {
      type: "Flood",
      probability: 35,
      affectedAreas: ["Downtown", "River District", "Low Valley"],
      timeline: "3-5 days",
      preparednessLevel: 68,
    },
    {
      type: "Heat Wave",
      probability: 78,
      affectedAreas: ["City Center", "Industrial Zone", "Suburbs"],
      timeline: "5-7 days",
      preparednessLevel: 45,
    },
    {
      type: "Air Pollution Event",
      probability: 52,
      affectedAreas: ["Industrial Zone", "Highway Corridor"],
      timeline: "2-3 days",
      preparednessLevel: 72,
    },
  ];

  const resourcePredictions = [
    { resource: "Water Supply", demand: "High", currentStock: 85, predictedNeed: 120 },
    { resource: "Medical Kits", demand: "Medium", currentStock: 450, predictedNeed: 380 },
    { resource: "Food Supplies", demand: "Medium", currentStock: 2000, predictedNeed: 1800 },
    { resource: "Shelter Capacity", demand: "Low", currentStock: 500, predictedNeed: 200 },
  ];

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Update with slightly modified predictions
    setPredictions((prev) =>
      prev.map((p) => ({
        ...p,
        confidence: Math.min(99, Math.max(50, p.confidence + Math.floor(Math.random() * 10) - 5)),
      }))
    );
    
    setLastUpdated(new Date().toLocaleString());
    setIsLoading(false);
  };

  const trendIcons = {
    up: <TrendingUp className="h-4 w-4 text-danger" />,
    down: <TrendingUp className="h-4 w-4 text-success rotate-180" />,
    stable: <span className="h-4 w-4 text-muted-foreground">→</span>,
  };

  const riskColors = {
    low: "bg-success/20 text-success",
    medium: "bg-warning/20 text-warning",
    high: "bg-danger/20 text-danger",
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              AI Predictions & Insights
            </CardTitle>
            <CardDescription>
              Machine learning powered environmental forecasts
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">Last updated: {lastUpdated}</p>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="environmental">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="environmental">Environment</TabsTrigger>
            <TabsTrigger value="disaster">Disaster Risk</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="environmental" className="space-y-4 mt-4">
            {predictions.map((pred, i) => (
              <div key={i} className="p-4 rounded-lg border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {pred.category === "Air Quality" && <Wind className="h-4 w-4 text-primary" />}
                    {pred.category === "Flood Risk" && <Droplets className="h-4 w-4 text-primary" />}
                    {pred.category === "Temperature" && <Thermometer className="h-4 w-4 text-primary" />}
                    {pred.category === "Industrial Emissions" && <AlertTriangle className="h-4 w-4 text-primary" />}
                    <span className="font-medium">{pred.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {trendIcons[pred.trend]}
                    <Badge className={riskColors[pred.risk]}>{pred.risk} risk</Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{pred.prediction}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Timeframe: {pred.timeframe}</span>
                  <div className="flex items-center gap-2">
                    <span>Confidence:</span>
                    <Progress value={pred.confidence} className="w-24 h-2" />
                    <span className="font-medium">{pred.confidence}%</span>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="disaster" className="space-y-4 mt-4">
            {disasterPredictions.map((pred, i) => (
              <div key={i} className="p-4 rounded-lg border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{pred.type}</span>
                  <Badge
                    className={
                      pred.probability > 60
                        ? "bg-danger/20 text-danger"
                        : pred.probability > 30
                        ? "bg-warning/20 text-warning"
                        : "bg-success/20 text-success"
                    }
                  >
                    {pred.probability}% probability
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Timeline: </span>
                    <span className="font-medium">{pred.timeline}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Preparedness: </span>
                    <span className="font-medium">{pred.preparednessLevel}%</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Affected Areas:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {pred.affectedAreas.map((area) => (
                      <Badge key={area} variant="outline" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="resources" className="space-y-4 mt-4">
            <div className="text-sm text-muted-foreground mb-4">
              Predicted resource requirements based on disaster probability analysis
            </div>
            {resourcePredictions.map((pred, i) => (
              <div key={i} className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{pred.resource}</span>
                  <Badge
                    className={
                      pred.demand === "High"
                        ? "bg-danger/20 text-danger"
                        : pred.demand === "Medium"
                        ? "bg-warning/20 text-warning"
                        : "bg-success/20 text-success"
                    }
                  >
                    {pred.demand} demand
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Current Stock: </span>
                    <span className="font-medium">{pred.currentStock} units</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Predicted Need: </span>
                    <span className="font-medium">{pred.predictedNeed} units</span>
                  </div>
                </div>
                <Progress
                  value={(pred.currentStock / pred.predictedNeed) * 100}
                  className="h-2 mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {pred.currentStock >= pred.predictedNeed
                    ? "✓ Sufficient stock available"
                    : `⚠ ${pred.predictedNeed - pred.currentStock} units shortage expected`}
                </p>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
