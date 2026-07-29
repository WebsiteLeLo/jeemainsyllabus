import { useProgress } from "@/hooks/useProgress";
import { syllabus, getTotalTopics, getCompletedTopics } from "@/data/syllabus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target, Trophy, Clock, RefreshCcw } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { completedIds, resetAll } = useProgress();
  
  const totalTopics = getTotalTopics();
  const completedCount = getCompletedTopics(completedIds);
  const overallPercent = totalTopics === 0 ? 0 : Math.round((completedCount / totalTopics) * 100);

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <header className="flex flex-wrap gap-3 justify-between items-start">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Mission Control</h1>
          <p className="text-muted-foreground mt-1 text-sm">Your overall JEE Mains preparation status.</p>
        </div>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-muted-foreground hover:text-destructive hover:border-destructive font-mono text-xs shrink-0">
              <RefreshCcw className="w-3 h-3 mr-2" />
              SYSTEM RESET
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="mx-4">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete all your tracking progress across all subjects.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={resetAll} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Confirm Reset
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Global Progress</CardTitle>
            <Target className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">{overallPercent}%</div>
            <p className="text-xs text-muted-foreground mt-1">Of total syllabus completed</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Topics Mastered</CardTitle>
            <Trophy className="w-4 h-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">{completedCount} <span className="text-lg text-muted-foreground font-sans">/ {totalTopics}</span></div>
            <p className="text-xs text-muted-foreground mt-1">Individual topics marked done</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Topics Remaining</CardTitle>
            <Clock className="w-4 h-4 text-chart-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">{totalTopics - completedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting completion</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 tracking-tight">Subject Telemetry</h2>
        <div className="space-y-4">
          {syllabus.map((subject) => {
            let subTotal = 0;
            let subCompleted = 0;
            subject.units.forEach(u => {
              subTotal += u.topics.length;
              u.topics.forEach(t => {
                if (completedIds.has(t.id)) subCompleted++;
              });
            });
            const pct = subTotal === 0 ? 0 : Math.round((subCompleted / subTotal) * 100);
            
            let indicatorColor = "bg-primary";
            if (subject.id === "mathematics") indicatorColor = "bg-subject-math";
            if (subject.id === "physics") indicatorColor = "bg-subject-physics";
            if (subject.id === "chemistry") indicatorColor = "bg-subject-chemistry";

            return (
              <Card key={subject.id} className="border-border/50 overflow-hidden">
                <CardContent className="p-4 md:p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${indicatorColor}`} />
                      <h3 className="font-semibold text-base md:text-lg">{subject.name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-lg md:text-xl">{pct}%</span>
                      <p className="text-xs text-muted-foreground font-mono">{subCompleted} / {subTotal} TOPICS</p>
                    </div>
                  </div>
                  <Progress value={pct} indicatorClassName={indicatorColor} className="h-2 bg-secondary" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
