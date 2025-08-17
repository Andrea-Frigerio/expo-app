import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import OceanBackground from "./components/OceanBackground";
import AnimatedBackground from "./components/AnimatedBackground";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import LoadingScreen from "./components/LoadingScreen";
import ClickRipple from "./components/ClickRipple";

// Dynamic imports for code splitting
const Index = lazy(() => import("./pages/Index"));
const Landing = lazy(() => import("./pages/Landing"));
const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const MeditationTool = lazy(() => import("./components/MeditationTool"));
const TestOcean = lazy(() => import("./pages/TestOcean"));
const UIEnhancements = lazy(() => import("./pages/UIEnhancements"));
const BreathingDemo = lazy(() => import("./pages/BreathingDemo"));
const BreathingFillDemo = lazy(() => import("./pages/BreathingFillDemo"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          
          {/* 🌊 Click Ripple Effect */}
          <ClickRipple />
          
          {/* 🌊 Beautiful Ocean Background */}
          <OceanBackground />
          
          {/* 🌊 Animated Background Particles */}
          <AnimatedBackground />
          
          <BrowserRouter>
            <Suspense fallback={<LoadingScreen />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/landing" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/meditation" element={<MeditationTool />} />
                <Route path="/test-ocean" element={<TestOcean />} />
                <Route path="/ui-enhancements" element={<UIEnhancements />} />
                <Route path="/breathing-demo" element={<BreathingDemo />} />
                <Route path="/breathing-fill-demo" element={<BreathingFillDemo />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
