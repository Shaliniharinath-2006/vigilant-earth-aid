import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import PublicDashboardNew from "./pages/dashboard/PublicDashboardNew";
import GovernmentDashboard from "./pages/dashboard/GovernmentDashboard";
import NGODashboard from "./pages/dashboard/NGODashboard";
import ResearcherDashboard from "./pages/dashboard/ResearcherDashboard";
import DonorDashboard from "./pages/dashboard/DonorDashboard";
import ResponderDashboard from "./pages/dashboard/ResponderDashboard";
import NotFound from "./pages/NotFound";
import { Loader2 } from "lucide-react";

const queryClient = new QueryClient();

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/login" element={<Navigate to="/auth" replace />} />
      
      {/* Dashboard Routes */}
      <Route
        path="/dashboard/public"
        element={
          <ProtectedRoute>
            <PublicDashboardNew />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/public/*"
        element={
          <ProtectedRoute>
            <PublicDashboardNew />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/government"
        element={
          <ProtectedRoute>
            <GovernmentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/government/*"
        element={
          <ProtectedRoute>
            <GovernmentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/ngo"
        element={
          <ProtectedRoute>
            <NGODashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/ngo/*"
        element={
          <ProtectedRoute>
            <NGODashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/researcher"
        element={
          <ProtectedRoute>
            <ResearcherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/researcher/*"
        element={
          <ProtectedRoute>
            <ResearcherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/donor"
        element={
          <ProtectedRoute>
            <DonorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/donor/*"
        element={
          <ProtectedRoute>
            <DonorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/responder"
        element={
          <ProtectedRoute>
            <ResponderDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/responder/*"
        element={
          <ProtectedRoute>
            <ResponderDashboard />
          </ProtectedRoute>
        }
      />
      
      {/* Legacy routes redirect */}
      <Route path="/dashboard/activists" element={<Navigate to="/dashboard/ngo" replace />} />
      <Route path="/dashboard/legal" element={<Navigate to="/dashboard/public" replace />} />
      <Route path="/dashboard/researchers" element={<Navigate to="/dashboard/researcher" replace />} />
      <Route path="/dashboard/donors" element={<Navigate to="/dashboard/donor" replace />} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AppRoutes />
        </TooltipProvider>
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
