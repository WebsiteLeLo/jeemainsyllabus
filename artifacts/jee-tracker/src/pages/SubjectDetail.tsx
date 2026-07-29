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
    <div className="space-y-6 md:space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <header className="space-y-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{subject.name}</h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm uppercase tracking-wider">
            {subject.units.length} Units • {subjectTotal} Topics
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Progress value={subjectPct} indicatorClassName={indicatorColor} className="flex-1 h-3" />
          <span className="font-mono font-bold text-lg min-w-[3rem] text-right">{subjectPct}%</span>
        </div>
      </header>

      <div className="space-y-3">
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
                {/* Unit header — stacks on very small screens */}
                <div className="p-3 md:p-4">
                  <div className="flex items-start gap-3">
                    {/* Unit number badge */}
                    <div className={`w-8 h-8 rounded flex items-center justify-center font-mono text-sm font-bold shrink-0 transition-colors ${isComplete ? indicatorColor + ' text-white' : 'bg-secondary text-secondary-foreground'}`}>
                      {unit.number}
                    </div>

                    {/* Unit name + progress — fills remaining space */}
                    <CollapsibleTrigger asChild>
                      <div className="flex-1 min-w-0 cursor-pointer select-none group">
                        <h3 className="font-semibold text-sm md:text-base flex items-center gap-2 leading-snug">
                          <span className="truncate">{unit.name}</span>
                          {isComplete && <CheckCircle2 className={`w-4 h-4 shrink-0 ${indicatorColor.replace('bg-', 'text-')}`} />}
                        </h3>
                        <div className="flex items-center gap-2 mt-1.5">
                          <Progress value={unitPct} indicatorClassName={indicatorColor} className="h-1.5 flex-1 max-w-[8rem] md:max-w-[10rem]" />
                          <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">{unitCompleted}/{unitTotal}</span>
                        </div>
                      </div>
                    </CollapsibleTrigger>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation();
                          markUnit(unit.topics.map(t => t.id));
                        }}
                        disabled={isComplete}
                        className="text-xs font-mono h-8 px-2 hidden sm:flex"
                      >
                        MARK ALL
                      </Button>
                      {/* On mobile: small icon-only mark-all */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          markUnit(unit.topics.map(t => t.id));
                        }}
                        disabled={isComplete}
                        className="w-7 h-7 sm:hidden"
                        title="Mark all done"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </Button>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </Button>
                      </CollapsibleTrigger>
                    </div>
                  </div>
                </div>

                <CollapsibleContent>
                  <div className="border-t border-border/50 p-2 bg-black/5 dark:bg-white/5">
                    {unit.topics.map((topic, index) => {
                      const isChecked = completedIds.has(topic.id);
                      return (
                        <label 
                          key={topic.id} 
                          className="flex items-start gap-3 p-2.5 md:p-3 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <Checkbox 
                            checked={isChecked}
                            onCheckedChange={() => toggleTopic(topic.id)}
                            className="mt-0.5 shrink-0"
                          />
                          <div className={`text-sm leading-snug transition-colors ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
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
