import { Sidebar } from "@/components/Sidebar";
import { Route, Switch, Router as WouterRouter } from "wouter";
import Dashboard from "@/pages/Dashboard";
import SubjectDetail from "@/pages/SubjectDetail";
import Analysis from "@/pages/Analysis";
import NotFound from "@/pages/not-found";

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/subject/:id" component={SubjectDetail} />
      <Route path="/analysis" component={Analysis} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, '') || ''}>
      <AppShell>
        <Router />
      </AppShell>
    </WouterRouter>
  );
}

export default App;
