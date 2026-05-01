import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Agriculture from "./pages/Agriculture.tsx";
import Water from "./pages/Water.tsx";
import Training from "./pages/Training.tsx";
import Finance from "./pages/Finance.tsx";
import ETLPipeline from "./pages/ETLPipeline.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/agriculture" element={<Agriculture />} />
          <Route path="/water" element={<Water />} />
          <Route path="/training" element={<Training />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/etl" element={<ETLPipeline />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
