import { useEffect } from "react";
import { Route, Switch } from "wouter";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./hooks/useAuth";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProblemsPage from "./pages/ProblemsPage";
import ProblemPage from "./pages/ProblemPage";
import ProgressPage from "./pages/ProgressPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import AuthPage from "./pages/AuthPage";

export default function App() {
  const { checkAuth, loading } = useAuth();

  useEffect(() => {
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-text-secondary text-sm">Loading CodeLab...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a25",
            color: "#e4e4ef",
            border: "1px solid #1e1e2e",
          },
        }}
      />
      <Navbar />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/problems" component={ProblemsPage} />
        <Route path="/problem/:slug" component={ProblemPage} />
        <Route path="/progress" component={ProgressPage} />
        <Route path="/leaderboard" component={LeaderboardPage} />
        <Route path="/auth" component={AuthPage} />
        <Route>
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="text-text-secondary">Page not found</p>
          </div>
        </Route>
      </Switch>
    </div>
  );
}
