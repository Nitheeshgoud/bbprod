import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import VendorDashboard from "./pages/VendorDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import LogoutPage from "./pages/Logout";
import VendorRegistration from "./pages/VendorRegistration";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ComingSoon from "./components/ComingSoon";
import TermsAndConditions from "./pages/TermsAndConditions";
import DataDeletionPolicy from "./pages/DataDeletionPolicy";

//const queryClient = new QueryClient();

const App = () => (
 // <QueryClientProvider client={queryClient}>
   <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              
              {/* Vendor Routes - TODO: Re-enable auth guards after SMS provider integration */}
              <Route 
                path="/vendor-dashboard" 
                element={<VendorDashboard />}
                // TODO: Re-enable ProtectedRoute after SMS provider integration
                // element={
                //   <ProtectedRoute requiredRole="vendor">
                //     <VendorDashboard />
                //   </ProtectedRoute>
                // } 
              />
              <Route 
                path="/vendor/registration" 
                element={<VendorRegistration />}
                // TODO: Re-enable ProtectedRoute after SMS provider integration
                // element={
                //   <ProtectedRoute requiredRole="vendor">
                //     <VendorRegistration />
                //   </ProtectedRoute>
                // } 
              />

              {/* Demo Dashboard - No Auth Required */}
              <Route path="/demo-dashboard" element={<VendorDashboard />} />
              
              {/* Customer Coming Soon */}
              <Route path="/customer/*" element={<ComingSoon />} />
              
              {/* Legal Pages */}
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/data-deletion-policy" element={<DataDeletionPolicy />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
     </AuthProvider>
 // </QueryClientProvider>
);

export default App;
