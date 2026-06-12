import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import Operations from "./pages/Operations.tsx";
import WMI from "./pages/WMI.tsx";
import WMIAssets from "./pages/WMIAssets.tsx";
import WMIOps from "./pages/WMIOps.tsx";
import IOC from "./pages/IOC.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/market-intelligence" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/operations" element={<ProtectedRoute section="operations"><Operations /></ProtectedRoute>} />
            <Route path="/wmi" element={<ProtectedRoute section="wmi"><WMI /></ProtectedRoute>} />
            <Route path="/wmi/assets" element={<ProtectedRoute section="wmi"><WMIAssets /></ProtectedRoute>} />
            <Route path="/wmi/ops" element={<ProtectedRoute section="wmi"><WMIOps /></ProtectedRoute>} />
            <Route path="/ioc" element={<ProtectedRoute section="ioc"><IOC /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
