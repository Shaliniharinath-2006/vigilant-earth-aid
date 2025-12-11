import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, MapPin, Clock, User, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface LegalCase {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  status: string;
  priority: string;
  votes_count: number;
  is_anonymous: boolean;
  created_at: string;
  user_id: string | null;
}

interface LegalCaseCardProps {
  case_: LegalCase;
  userVoted?: boolean;
  onVoteChange?: () => void;
  showActions?: boolean;
}

const statusColors: Record<string, string> = {
  pending: "bg-muted text-muted-foreground",
  under_review: "bg-warning/20 text-warning",
  verified: "bg-primary/20 text-primary",
  filed: "bg-success/20 text-success",
  resolved: "bg-success text-success-foreground",
  rejected: "bg-danger/20 text-danger",
};

const priorityColors: Record<string, string> = {
  low: "bg-muted",
  medium: "bg-warning/20",
  high: "bg-danger/20",
  critical: "bg-danger",
};

export function LegalCaseCard({ case_, userVoted = false, onVoteChange, showActions = true }: LegalCaseCardProps) {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [isVoting, setIsVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState(userVoted);
  const [voteCount, setVoteCount] = useState(case_.votes_count);

  const handleVote = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to vote on cases.",
        variant: "destructive",
      });
      return;
    }

    setIsVoting(true);

    if (hasVoted) {
      // Remove vote
      const { error } = await supabase
        .from("case_votes")
        .delete()
        .eq("case_id", case_.id)
        .eq("user_id", user.id);

      if (error) {
        toast({
          title: "Error",
          description: "Failed to remove vote",
          variant: "destructive",
        });
      } else {
        setHasVoted(false);
        setVoteCount((v) => v - 1);
        onVoteChange?.();
      }
    } else {
      // Add vote
      const { error } = await supabase
        .from("case_votes")
        .insert({ case_id: case_.id, user_id: user.id });

      if (error) {
        toast({
          title: "Error",
          description: error.message.includes("duplicate") ? "You already voted" : "Failed to add vote",
          variant: "destructive",
        });
      } else {
        setHasVoted(true);
        setVoteCount((v) => v + 1);
        onVoteChange?.();
      }
    }

    setIsVoting(false);
  };

  const handleReview = async (decision: "approve" | "reject") => {
    if (!user || !profile) return;

    const { error } = await supabase.from("case_reviews").insert({
      case_id: case_.id,
      reviewer_id: user.id,
      review_type: profile.role,
      decision,
      notes: `${decision === "approve" ? "Approved" : "Rejected"} by ${profile.full_name || profile.email}`,
    });

    if (!error) {
      // Update case status
      await supabase
        .from("legal_cases")
        .update({ 
          status: decision === "approve" ? "verified" : "rejected",
          updated_at: new Date().toISOString(),
        })
        .eq("id", case_.id);

      toast({
        title: decision === "approve" ? "Case Approved" : "Case Rejected",
        description: "The case status has been updated.",
      });
      onVoteChange?.();
    }
  };

  const isOfficial = profile?.role === "ngo" || profile?.role === "government";
  const canReview = isOfficial && case_.status === "pending";

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge className={priorityColors[case_.priority]}>{case_.priority}</Badge>
              <Badge variant="outline">{case_.category}</Badge>
            </div>
            <CardTitle className="text-lg">{case_.title}</CardTitle>
          </div>
          <Badge className={statusColors[case_.status]}>
            {case_.status.replace("_", " ")}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{case_.description}</p>
        
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {case_.location}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {new Date(case_.created_at).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {case_.is_anonymous ? "Anonymous" : "Verified User"}
          </div>
        </div>

        {showActions && (
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-2">
              <Button
                variant={hasVoted ? "default" : "outline"}
                size="sm"
                onClick={handleVote}
                disabled={isVoting}
                className="gap-1"
              >
                <ThumbsUp className={`h-4 w-4 ${hasVoted ? "fill-current" : ""}`} />
                {voteCount} Support{voteCount !== 1 ? "s" : ""}
              </Button>
            </div>

            {canReview && (
              <div className="flex gap-2">
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => handleReview("approve")}
                  className="gap-1"
                >
                  <CheckCircle className="h-4 w-4" />
                  Approve
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleReview("reject")}
                  className="gap-1"
                >
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
