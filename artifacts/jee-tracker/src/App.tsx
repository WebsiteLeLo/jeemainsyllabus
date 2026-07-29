import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Route, Switch, Router as WouterRouter } from "wouter";
import Dashboard from "@/pages/Dashboard";
import SubjectDetail from "@/pages/SubjectDetail";
import Analysis from "@/pages/Analysis";
import NotFound from "@/pages/not-found";
import { BookOpen, Menu } from "lucide-react";

function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-[100dvh] bg-background text-foreground">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden flex items-center gap-3 px-4 py-3 border-b bg-card sticky top-0 z-40">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-bold font-mono tracking-tight flex items-center gap-1.5 text-base">
            <BookOpen className="h-4 w-4 text-primary" />
            JEE.TRACK
          </span>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>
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
