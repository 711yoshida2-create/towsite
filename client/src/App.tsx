import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Works from "./pages/Works";
import Solution from "./pages/Solution";
import Promotion from "./pages/Promotion";
import Magazine from "./pages/Magazine";
import IR from "./pages/IR";
import Careers from "./pages/Careers";
import Company from "./pages/Company";
import Recruit from "./pages/Recruit";
import News from "./pages/News";
import RealEntertainment from "./pages/RealEntertainment";


function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/works" component={Works} />
      <Route path="/solution" component={Solution} />
      <Route path="/promotion" component={Promotion} />
      <Route path="/magazine" component={Magazine} />
      <Route path="/ir" component={IR} />
      <Route path="/news" component={News} />
      <Route path="/careers" component={Recruit} />
      <Route path="/real-entertainment" component={RealEntertainment} />
      <Route path="/company" component={Company} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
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
