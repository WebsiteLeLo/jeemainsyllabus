import { useProgress } from "@/hooks/useProgress";
import { syllabus } from "@/data/syllabus";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts";

export default function Analysis() {
  const { completedIds } = useProgress();

  const subjectData = syllabus.map(subject => {
    let total = 0;
    let completed = 0;
    subject.units.forEach(u => {
      total += u.topics.length;
      u.topics.forEach(t => {
        if (completedIds.has(t.id)) completed++;
      });
    });
    return {
      name: subject.name,
      id: subject.id,
      completed,
      total,
      pct: total === 0 ? 0 : Math.round((completed / total) * 100),
      fill: `hsl(var(--chart-${subject.id === 'mathematics' ? '1' : subject.id === 'physics' ? '2' : '3'}))`
    };
  });

  const unitData = syllabus.flatMap(subject => 
    subject.units.map(unit => {
      const total = unit.topics.length;
      const completed = unit.topics.filter(t => completedIds.has(t.id)).length;
      return {
        name: `${subject.name.substring(0,4)}: ${unit.name.substring(0, 25)}${unit.name.length > 25 ? '...' : ''}`,
        fullName: `${subject.name} - ${unit.name}`,
        subject: subject.id,
        completed,
        total,
        pct: total === 0 ? 0 : Math.round((completed / total) * 100),
        fill: `hsl(var(--chart-${subject.id === 'mathematics' ? '1' : subject.id === 'physics' ? '2' : '3'}))`
      };
    })
  ).sort((a, b) => a.pct - b.pct);

  const weakestUnits = unitData.slice(0, 10);
  const strongestUnits = [...unitData].sort((a, b) => b.pct - a.pct).slice(0, 10);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-popover text-popover-foreground border border-border/50 p-3 rounded-md shadow-lg text-sm">
          <p className="font-semibold mb-1">{data.fullName}</p>
          <p className="font-mono text-muted-foreground">{data.completed} / {data.total} topics completed</p>
          <p className="font-mono text-primary font-bold mt-1">{data.pct}% Complete</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Performance Analysis</h1>
        <p className="text-muted-foreground mt-1 font-mono text-sm">Data-driven insights to optimize study focus.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subjectData.map(subject => (
          <Card key={subject.id} className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{subject.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-end mb-2">
                <div className="text-4xl font-bold font-mono">{subject.pct}%</div>
                <div className="text-sm text-muted-foreground font-mono mb-1">{subject.completed}/{subject.total}</div>
              </div>
              <div className="h-4 w-full bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-500 ease-out" 
                  style={{ width: `${subject.pct}%`, backgroundColor: subject.fill }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <Card className="border-border/50 flex flex-col h-[500px]">
          <CardHeader>
            <CardTitle>Top 10 Weakest Units</CardTitle>
            <CardDescription>Units with the lowest completion percentage</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weakestUnits} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11, fontFamily: 'var(--app-font-mono)' }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))' }} />
                <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={20}>
                  {weakestUnits.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
                <ReferenceLine x={50} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50 flex flex-col h-[500px]">
          <CardHeader>
            <CardTitle>Top 10 Strongest Units</CardTitle>
            <CardDescription>Units with the highest completion percentage</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={strongestUnits} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11, fontFamily: 'var(--app-font-mono)' }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))' }} />
                <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={20}>
                  {strongestUnits.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
                <ReferenceLine x={50} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>All Units Completion</CardTitle>
          <CardDescription>Comprehensive view of all units sorted by progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[1200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={unitData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} position="top" tick={{ fontFamily: 'var(--app-font-mono)' }} />
                <YAxis dataKey="name" type="category" width={160} tick={{ fontSize: 10, fontFamily: 'var(--app-font-mono)' }} interval={0} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))' }} />
                <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={12}>
                  {unitData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
