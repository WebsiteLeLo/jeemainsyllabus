import { Link, useLocation } from "wouter";
import { BookOpen, LayoutDashboard, LineChart, Beaker, Atom, Target, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/subject/mathematics", label: "Mathematics", icon: Target, colorClass: "text-subject-math" },
  { href: "/subject/physics", label: "Physics", icon: Atom, colorClass: "text-subject-physics" },
  { href: "/subject/chemistry", label: "Chemistry", icon: Beaker, colorClass: "text-subject-chemistry" },
  { href: "/analysis", label: "Analysis", icon: LineChart },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location] = useLocation();

  const navContent = (
    <>
      <div className="p-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tight flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            JEE.TRACK
          </h1>
          <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider font-mono">
            Precision Syllabus Tracker
          </p>
        </div>
        {/* Close button — mobile only */}
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1 rounded-md text-muted-foreground hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors hover-elevate",
                isActive
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              <Icon className={cn("h-4 w-4", item.colorClass)} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50 text-xs text-muted-foreground font-mono">
        v1.0.0
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex w-64 border-r bg-card min-h-[100dvh] flex-col shrink-0">
        {navContent}
      </div>

      {/* Mobile drawer overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          {/* Drawer panel */}
          <div className="relative w-72 bg-card flex flex-col h-full shadow-xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
