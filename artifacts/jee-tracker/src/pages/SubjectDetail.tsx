import { syllabus } from "@/data/syllabus";
import { useProgress } from "@/hooks/useProgress";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Card } from "@/components/ui/card";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function SubjectDetail({ params }: { params: { id: string } }) {
  const subjectId = params?.id;
  const subject = syllabus.find(s => s.id === subjectId);
  const { completedIds, toggleTopic, markUnit } = useProgress();

  // Keep track of which collapsibles are open
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});

  if (!subject) {
    return <div className="p-8 text-center text-muted-foreground font-mono">Subject not found.</div>;
  }

  const toggleUnit = (unitId: string) => {
    setOpenUnits(prev => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  let subjectTotal = 0;
  let subjectCompleted = 0;
  subject.units.forEach(u => {
    subjectTotal += u.topics.length;
    u.topics.forEach(t => {
      if (completedIds.has(t.id)) subjectCompleted++;
    });
  });
  const subjectPct = subjectTotal === 0 ? 0 : Math.round((subjectCompleted / subjectTotal) * 100);

  let indicatorColor = "bg-primary";
  if (subject.id === "mathematics") indicatorColor = "bg-subject-math";
  if (subject.id === "physics") indicatorColor = "bg-subject-physics";
  if (subject.id === "chemistry") indicatorColor = "bg-subject-chemistry";

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <header className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{subject.name}</h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm uppercase tracking-wider">
            {subject.units.length} Units • {subjectTotal} Topics
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Progress value={subjectPct} indicatorClassName={indicatorColor} className="flex-1 h-3" />
          <span className="font-mono font-bold text-lg min-w-[3rem] text-right">{subjectPct}%</span>
        </div>
      </header>

      <div className="space-y-4">
        {subject.units.map(unit => {
          const unitTotal = unit.topics.length;
          const unitCompleted = unit.topics.filter(t => completedIds.has(t.id)).length;
          const unitPct = unitTotal === 0 ? 0 : Math.round((unitCompleted / unitTotal) * 100);
          const isComplete = unitCompleted === unitTotal && unitTotal > 0;
          const isOpen = openUnits[unit.id] ?? false;

          return (
            <Collapsible
              key={unit.id}
              open={isOpen}
              onOpenChange={() => toggleUnit(unit.id)}
            >
              <Card className={`border transition-colors duration-200 ${isComplete ? 'border-primary/50 bg-primary/5' : 'border-border/50'}`}>
                <div className="flex items-center justify-between p-4">
                  <CollapsibleTrigger asChild>
                    <div className="flex-1 flex items-center gap-4 cursor-pointer group select-none">
                      <div className={`w-8 h-8 rounded flex items-center justify-center font-mono text-sm font-bold transition-colors ${isComplete ? indicatorColor + ' text-white' : 'bg-secondary text-secondary-foreground group-hover:bg-secondary/80'}`}>
                        {unit.number}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-base flex items-center gap-2">
                          {unit.name}
                          {isComplete && <CheckCircle2 className={`w-4 h-4 ${indicatorColor.replace('bg-', 'text-')}`} />}
                        </h3>
                        <div className="flex items-center gap-3 mt-1">
                          <Progress value={unitPct} indicatorClassName={indicatorColor} className="h-1.5 w-32" />
                          <span className="text-xs text-muted-foreground font-mono">{unitCompleted}/{unitTotal}</span>
                        </div>
                      </div>
                    </div>
                  </CollapsibleTrigger>
                  
                  <div className="flex items-center gap-2 pl-4 border-l border-border/50 ml-4">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={(e) => {
                        e.stopPropagation();
                        markUnit(unit.topics.map(t => t.id));
                      }}
                      disabled={isComplete}
                      className="text-xs font-mono"
                    >
                      MARK ALL
                    </Button>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                <CollapsibleContent>
                  <div className="border-t border-border/50 p-2 bg-black/5 dark:bg-white/5">
                    {unit.topics.map((topic, index) => {
                      const isChecked = completedIds.has(topic.id);
                      return (
                        <label 
                          key={topic.id} 
                          className="flex items-start gap-3 p-3 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <Checkbox 
                            checked={isChecked}
                            onCheckedChange={() => toggleTopic(topic.id)}
                            className="mt-0.5"
                          />
                          <div className={`text-sm leading-tight transition-colors ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                            <span className="font-mono text-xs opacity-50 mr-2">{unit.number}.{index + 1}</span>
                            {topic.name}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          );
        })}
      </div>
    </div>
  );
}
