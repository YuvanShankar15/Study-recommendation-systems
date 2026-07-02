import { motion } from "framer-motion";
import { useTimetable } from "../context/TimetableContext";
import { Link } from "react-router-dom";
import { PieChart as PieChartIcon, AlertCircle } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts";

export default function Analytics() {
  const { timetableData } = useTimetable();

  if (!timetableData) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
        <h2 className="text-xl font-semibold text-white">No Analytics Available</h2>
        <p className="text-muted-foreground mt-2 max-w-md">Upload a timetable first to generate academic analytics.</p>
        <Link to="/timetable" className="mt-6 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl font-medium transition-colors">
          Go to Upload
        </Link>
      </div>
    );
  }

  const { analytics, subjects, labs } = timetableData;

  // Prepare data for Theory vs Lab chart
  const theoryCount = subjects?.filter(s => s.type !== "Lab")?.length || 0;
  const labCount = labs?.length || 0;
  
  const typeData = [
    { name: "Theory", value: theoryCount },
    { name: "Laboratory", value: labCount }
  ];
  const COLORS = ["#3b82f6", "#f97316"];

  // Prepare data for Workload chart (Mock progression over weeks)
  const workloadData = [
    { name: "Week 1", hours: 10 },
    { name: "Week 2", hours: 15 },
    { name: "Week 3", hours: 18 },
    { name: "Week 4", hours: analytics?.weeklyStudyHours || 24 },
    { name: "Week 5", hours: 26 }
  ];

  // Subject Credits Data
  const creditsData = subjects?.map(s => ({
    name: s.subjectCode,
    credits: parseInt(s.credits) || 0
  })) || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card/40 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <PieChartIcon className="text-primary w-7 h-7" />
            Academic Analytics
          </h1>
          <p className="text-muted-foreground mt-1">Data-driven insights into your workload and study health.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-sm font-medium text-muted-foreground mb-1">Study Health Score</h3>
          <p className="text-4xl font-bold text-emerald-400">{analytics?.studyHealthScore || 0}%</p>
          <div className="w-full bg-white/5 h-2 rounded-full mt-4 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${analytics?.studyHealthScore || 0}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-emerald-400 h-full rounded-full"
            />
          </div>
        </div>

        <div className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-sm font-medium text-muted-foreground mb-1">Stress Prediction</h3>
          <p className="text-4xl font-bold text-yellow-400 capitalize">{analytics?.stressPrediction || "Low"}</p>
          <p className="text-xs text-muted-foreground mt-2">Based on consecutive classes & labs</p>
        </div>

        <div className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-sm font-medium text-muted-foreground mb-1">Total Credits</h3>
          <p className="text-4xl font-bold text-blue-400">{analytics?.credits || 0}</p>
          <p className="text-xs text-muted-foreground mt-2">Across {analytics?.totalSubjects} subjects</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theory vs Lab Distribution */}
        <div className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md h-96 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">Subject Type Distribution</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  animationBegin={200}
                  animationDuration={1500}
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-sm text-muted-foreground">Theory ({theoryCount})</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div><span className="text-sm text-muted-foreground">Lab ({labCount})</span></div>
          </div>
        </div>

        {/* Expected Workload Over Time */}
        <div className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md h-96 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">Weekly Workload Trend</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={workloadData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#8b5cf6", strokeWidth: 2, stroke: "#1e1e2e" }}
                  activeDot={{ r: 6 }}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
