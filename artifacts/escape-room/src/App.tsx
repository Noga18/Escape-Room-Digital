import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { GameProvider } from "./context/GameContext";
import { LanguageProvider } from "./context/LanguageContext";
import { GameTimer } from "./components/GameTimer";

import IntroPage from "./pages/IntroPage";
import SolarSystemPage from "./pages/SolarSystemPage";
import VictoryPage from "./pages/VictoryPage";
import JupiterPage from "./pages/planets/JupiterPage";
import SaturnPage from "./pages/planets/SaturnPage";
import MarsPage from "./pages/planets/MarsPage";
import UranusPage from "./pages/planets/UranusPage";
import EarthPage from "./pages/planets/EarthPage";
import NeptunePage from "./pages/planets/NeptunePage";
import VenusPage from "./pages/planets/VenusPage";
import MercuryPage from "./pages/planets/MercuryPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={IntroPage} />
      <Route path="/solar-system" component={SolarSystemPage} />
      <Route path="/planet/jupiter" component={JupiterPage} />
      <Route path="/planet/saturn" component={SaturnPage} />
      <Route path="/planet/mars" component={MarsPage} />
      <Route path="/planet/uranus" component={UranusPage} />
      <Route path="/planet/earth" component={EarthPage} />
      <Route path="/planet/neptune" component={NeptunePage} />
      <Route path="/planet/venus" component={VenusPage} />
      <Route path="/planet/mercury" component={MercuryPage} />
      <Route path="/victory" component={VictoryPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <GameProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <GameTimer />
              <Router />
            </WouterRouter>
            <Toaster />
          </GameProvider>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
