import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Send, Phone, CheckCircle, Clock, AlertTriangle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface SMSNotificationProps {
  onSend?: (phone: string, message: string) => void;
}

export function SMSNotification({ onSend }: SMSNotificationProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sentNotifications, setSentNotifications] = useState<{
    id: string;
    phone: string;
    message: string;
    status: "pending" | "sent" | "failed";
    time: string;
  }[]>([]);

  const handleSend = async () => {
    if (!phone || !message) {
      toast({
        title: "Missing Information",
        description: "Please enter both phone number and message.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate SMS sending (in production, this would call a Twilio edge function)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Log to database
    if (user) {
      await supabase.from("sms_notifications").insert({
        user_id: user.id,
        phone,
        message,
        status: "sent",
      });
    }

    const newNotification = {
      id: Date.now().toString(),
      phone,
      message,
      status: "sent" as const,
      time: new Date().toLocaleTimeString(),
    };

    setSentNotifications((prev) => [newNotification, ...prev]);
    
    toast({
      title: "SMS Sent",
      description: `Alert sent to ${phone}`,
    });

    onSend?.(phone, message);
    setPhone("");
    setMessage("");
    setIsLoading(false);
  };

  const statusIcons = {
    pending: <Clock className="h-4 w-4 text-warning" />,
    sent: <CheckCircle className="h-4 w-4 text-success" />,
    failed: <AlertTriangle className="h-4 w-4 text-danger" />,
  };

  const quickMessages = [
    "⚠️ Emergency Alert: Evacuate immediately due to flood warning in your area.",
    "🌫️ Air Quality Alert: AQI levels unhealthy. Stay indoors and use masks outdoors.",
    "🔥 Fire Alert: Fire reported nearby. Follow evacuation routes.",
    "🚨 Chemical Leak: Chemical spill detected. Avoid the area and seek shelter.",
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          SMS Alert System
        </CardTitle>
        <CardDescription>
          Send emergency alerts to citizens via SMS (Demo Mode)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 px-3 bg-muted rounded-lg">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">+91</span>
            </div>
            <Input
              id="phone"
              placeholder="9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Quick Messages</Label>
          <div className="flex flex-wrap gap-2">
            {quickMessages.map((msg, i) => (
              <Button
                key={i}
                variant="outline"
                size="sm"
                className="text-xs h-auto py-1"
                onClick={() => setMessage(msg)}
              >
                {msg.slice(0, 30)}...
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            placeholder="Enter alert message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
          />
          <p className="text-xs text-muted-foreground">
            {message.length}/160 characters
          </p>
        </div>

        <Button variant="hero" className="w-full gap-2" onClick={handleSend} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Alert
            </>
          )}
        </Button>

        {sentNotifications.length > 0 && (
          <div className="border-t border-border pt-4 mt-4">
            <h4 className="text-sm font-semibold mb-3">Recent Notifications</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {sentNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 p-2 rounded-lg bg-muted/50 text-sm"
                >
                  {statusIcons[notif.status]}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{notif.phone}</span>
                      <Badge variant="outline" className="text-xs">
                        {notif.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {notif.message}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">{notif.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
