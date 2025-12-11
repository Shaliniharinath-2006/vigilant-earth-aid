import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PublicDashboard from "./pages/dashboard/PublicDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard/public" element={<PublicDashboard />} />
          {/* Placeholder routes for other dashboards */}
          <Route path="/dashboard/government" element={<PublicDashboard />} />
          <Route path="/dashboard/activists" element={<PublicDashboard />} />
          <Route path="/dashboard/legal" element={<PublicDashboard />} />
          <Route path="/dashboard/researchers" element={<PublicDashboard />} />
          <Route path="/dashboard/donors" element={<PublicDashboard />} />
          <Route path="/login" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
