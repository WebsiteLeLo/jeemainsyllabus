import { useProgress } from "@/hooks/useProgress";
import { syllabus } from "@/data/syllabus";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts";
import { useEffect, useState } from "react";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

export default function Analysis() {
  const { completedIds } = useProgress();
  const isMobile = useIsMobile();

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
      const shortName = isMobile
        ? unit.name.substring(0, 18) + (unit.name.length > 18 ? '…' : '')
        : `${subject.name.substring(0,4)}: ${unit.name.substring(0, 25)}${unit.name.length > 25 ? '...' : ''}`;
      return {
        name: shortName,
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

  // Y-axis widths: narrower on mobile
  const yAxisWidth = isMobile ? 90 : 120;
  const yAxisWidthAll = isMobile ? 80 : 160;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-popover text-popover-foreground border border-border/50 p-3 rounded-md shadow-lg text-sm max-w-[200px]">
          <p className="font-semibold mb-1 leading-snug">{data.fullName}</p>
          <p className="font-mono text-muted-foreground">{data.completed} / {data.total} topics</p>
          <p className="font-mono text-primary font-bold mt-1">{data.pct}% Complete</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Performance Analysis</h1>
        <p className="text-muted-foreground mt-1 font-mono text-sm">Data-driven insights to optimize study focus.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        {subjectData.map(subject => (
          <Card key={subject.id} className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base md:text-lg">{subject.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-end mb-2">
                <div className="text-3xl md:text-4xl font-bold font-mono">{subject.pct}%</div>
                <div className="text-sm text-muted-foreground font-mono mb-1">{subject.completed}/{subject.total}</div>
              </div>
              <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-500 ease-out" 
                  style={{ width: `${subject.pct}%`, backgroundColor: subject.fill }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <Card className="border-border/50 flex flex-col">
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Top 10 Weakest Units</CardTitle>
            <CardDescription>Units with the lowest completion percentage</CardDescription>
          </CardHeader>
          <CardContent className="min-h-0">
            <div className="h-64 sm:h-80 md:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weakestUnits} layout="vertical" margin={{ top: 5, right: 20, left: 5, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={yAxisWidth}
                    tick={{ fontSize: isMobile ? 9 : 11, fontFamily: 'var(--app-font-mono)' }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))' }} />
                  <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={isMobile ? 14 : 20}>
                    {weakestUnits.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                  <ReferenceLine x={50} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 flex flex-col">
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Top 10 Strongest Units</CardTitle>
            <CardDescription>Units with the highest completion percentage</CardDescription>
          </CardHeader>
          <CardContent className="min-h-0">
            <div className="h-64 sm:h-80 md:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={strongestUnits} layout="vertical" margin={{ top: 5, right: 20, left: 5, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={yAxisWidth}
                    tick={{ fontSize: isMobile ? 9 : 11, fontFamily: 'var(--app-font-mono)' }} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))' }} />
                  <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={isMobile ? 14 : 20}>
                    {strongestUnits.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                  <ReferenceLine x={50} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base md:text-lg">All Units Completion</CardTitle>
          <CardDescription>Comprehensive view of all units sorted by progress</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Height scales with number of units so bars stay readable */}
          <div style={{ height: `${unitData.length * (isMobile ? 22 : 26)}px`, minHeight: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={unitData} layout="vertical" margin={{ top: 5, right: 20, left: 5, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} position="top" tick={{ fontSize: isMobile ? 9 : 11, fontFamily: 'var(--app-font-mono)' }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={yAxisWidthAll}
                  tick={{ fontSize: isMobile ? 8 : 10, fontFamily: 'var(--app-font-mono)' }}
                  interval={0}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))' }} />
                <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={isMobile ? 10 : 12}>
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
