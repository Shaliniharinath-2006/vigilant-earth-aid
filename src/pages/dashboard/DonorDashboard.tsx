import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Heart, DollarSign, Package, Users, TrendingUp, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DonorDashboard() {
  const { toast } = useToast();
  const [donationType, setDonationType] = useState("money");
  const [amount, setAmount] = useState("");
  const [cause, setCause] = useState("");

  const handleDonate = () => {
    toast({
      title: "Thank you for your donation!",
      description: `Your ${donationType} donation has been recorded. (Demo mode)`,
    });
    setAmount("");
  };

  const impactStats = [
    { label: "Total Donated", value: "$12,450", icon: DollarSign },
    { label: "People Helped", value: "2,345", icon: Users },
    { label: "Supplies Sent", value: "890", icon: Package },
    { label: "Active Campaigns", value: "12", icon: Heart },
  ];

  const campaigns = [
    {
      name: "Flood Relief - Chennai",
      goal: 50000,
      raised: 34500,
      donors: 234,
      urgency: "high",
    },
    {
      name: "Clean Air Initiative",
      goal: 25000,
      raised: 18900,
      donors: 156,
      urgency: "medium",
    },
    {
      name: "Medical Supplies - Rural Areas",
      goal: 15000,
      raised: 14200,
      donors: 89,
      urgency: "high",
    },
    {
      name: "Environmental Education",
      goal: 10000,
      raised: 4500,
      donors: 67,
      urgency: "low",
    },
  ];

  const recentDonations = [
    { donor: "Anonymous", amount: 500, cause: "Flood Relief", time: "2 hours ago" },
    { donor: "Rajesh K.", amount: 1000, cause: "Medical Supplies", time: "5 hours ago" },
    { donor: "Priya S.", amount: 250, cause: "Clean Air", time: "1 day ago" },
    { donor: "Anonymous", amount: 2000, cause: "Flood Relief", time: "1 day ago" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Heart className="h-8 w-8 text-danger" />
            Donor Portal
          </h1>
          <p className="text-muted-foreground">Make a difference with transparent, trackable donations</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {impactStats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="donate">
          <TabsList>
            <TabsTrigger value="donate">Make a Donation</TabsTrigger>
            <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
            <TabsTrigger value="impact">Your Impact</TabsTrigger>
          </TabsList>

          <TabsContent value="donate" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Donation Form</CardTitle>
                  <CardDescription>Choose how you want to contribute</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label>Donation Type</Label>
                    <RadioGroup value={donationType} onValueChange={setDonationType}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="money" id="money" />
                        <Label htmlFor="money">Monetary Donation</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="supplies" id="supplies" />
                        <Label htmlFor="supplies">Supplies & Materials</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="volunteer" id="volunteer" />
                        <Label htmlFor="volunteer">Volunteer Time</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {donationType === "money" && (
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount (₹)</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                      <div className="flex gap-2 mt-2">
                        {[500, 1000, 2500, 5000].map((preset) => (
                          <Button
                            key={preset}
                            variant="outline"
                            size="sm"
                            onClick={() => setAmount(preset.toString())}
                          >
                            ₹{preset}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="cause">Select Cause</Label>
                    <select
                      id="cause"
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                      value={cause}
                      onChange={(e) => setCause(e.target.value)}
                    >
                      <option value="">Choose a cause...</option>
                      <option value="flood">Flood Relief</option>
                      <option value="medical">Medical Supplies</option>
                      <option value="environment">Environmental Protection</option>
                      <option value="education">Education & Awareness</option>
                    </select>
                  </div>

                  <Button variant="hero" className="w-full" onClick={handleDonate}>
                    <Heart className="h-4 w-4 mr-2" />
                    Complete Donation
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    All donations are tracked on blockchain for transparency
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Donations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentDonations.map((donation, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-success/20 flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-success" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{donation.donor}</p>
                            <p className="text-xs text-muted-foreground">{donation.cause}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-success">₹{donation.amount}</p>
                          <p className="text-xs text-muted-foreground">{donation.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="campaigns" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {campaigns.map((campaign) => (
                <Card key={campaign.name}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold">{campaign.name}</h3>
                      <Badge
                        className={
                          campaign.urgency === "high"
                            ? "bg-danger/20 text-danger"
                            : campaign.urgency === "medium"
                            ? "bg-warning/20 text-warning"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {campaign.urgency} priority
                      </Badge>
                    </div>
                    <Progress
                      value={(campaign.raised / campaign.goal) * 100}
                      className="h-2 mb-2"
                    />
                    <div className="flex justify-between text-sm mb-4">
                      <span className="text-muted-foreground">
                        ₹{campaign.raised.toLocaleString()} raised
                      </span>
                      <span className="font-medium">₹{campaign.goal.toLocaleString()} goal</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {campaign.donors} donors
                      </span>
                      <Button size="sm" variant="hero">
                        Donate Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="impact" className="mt-6">
            <Card>
              <CardContent className="p-8 text-center">
                <TrendingUp className="h-16 w-16 mx-auto mb-4 text-success" />
                <h3 className="text-2xl font-bold mb-2">Your Impact Report</h3>
                <p className="text-muted-foreground mb-6">
                  Sign in to view your donation history and impact metrics
                </p>
                <Button variant="hero">View Full Report</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
