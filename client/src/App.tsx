import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import WhoWeServe from "./pages/WhoWeServe";
import Services from "./pages/Services";
import Referrals from "./pages/Referrals";
import Admissions from "./pages/Admissions";
import CareJourney from "./pages/CareJourney";
import Compliance from "./pages/Compliance";
import Coverage from "./pages/Coverage";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/who-we-serve"} component={WhoWeServe} />
          <Route path={"/services"} component={Services} />
          <Route path={"/referrals"} component={Referrals} />
          <Route path={"/admissions"} component={Admissions} />
          <Route path={"/care-journey"} component={CareJourney} />
          <Route path={"/compliance"} component={Compliance} />
          <Route path={"/coverage"} component={Coverage} />
          <Route path={"/team"} component={Team} />
          <Route path={"/contact"} component={Contact} />
          <Route path={"/404"} component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
