import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTimetable } from "../context/TimetableContext";
import { useEffect } from "react";
import { 
  BookOpen, 
  BrainCircuit, 
  Calendar,
  LineChart, 
  MessageSquareCode,
  GraduationCap,
  Clock,
  Activity,
  AlertTriangle,
  Flame
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { timetableData, loadMockData } = useTimetable();

  // Load mock data if no data exists for demonstration purposes
  useEffect(() => {
    if (!timetableData) {
      loadMockData();
    }
  }, [timetableData, loadMockData]);

  if (!timetableData) {
    return <div className="flex justify-center items-center h-full">Loading dashboard data...</div>;
  }

  const { college, department, semester, analytics, studyPlan } = timetableData;

  return (
    <div className="space-y-6">
      {/* College Info Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-card/40 border border-white/5 backdrop-blur-md rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row gap-6 items-center justify-between"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">{college?.value || "Engineering College"}</h2>
          <p className="text-muted-foreground">{department?.value || "Department"} • {semester}</p>
        </div>
        <div className="flex gap-4">
          <Link to="/timetable" className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4" /> View Timetable
          </Link>
          <Link to="/chat" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm">
            <MessageSquareCode className="w-4 h-4" /> Ask AI
          </Link>
        </div>
      </motion.div>

      {/* Top Metrics Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <StatCard 
          icon={<Clock className="w-6 h-6" />}
          title="Weekly Study Hours" 
          value={`${analytics?.weeklyStudyHours || 0}h`} 
          color="text-blue-400" 
          bg="bg-blue-400/10" 
        />
        <StatCard 
          icon={<Activity className="w-6 h-6" />}
          title="Study Health Score" 
          value={`${analytics?.studyHealthScore || 0}%`} 
          color="text-emerald-400" 
          bg="bg-emerald-400/10" 
        />
        <StatCard 
          icon={<Flame className="w-6 h-6" />}
          title="Study Streak" 
          value="5 Days" 
          color="text-orange-400" 
          bg="bg-orange-400/10" 
        />
        <StatCard 
          icon={<AlertTriangle className="w-6 h-6" />}
          title="Attendance Risk" 
          value={analytics?.attendanceRisk || "Low"} 
          color={analytics?.attendanceRisk === "High" ? "text-red-400" : "text-yellow-400"} 
          bg={analytics?.attendanceRisk === "High" ? "bg-red-400/10" : "bg-yellow-400/10"} 
        />
      </motion.div>

      {/* Planner & Insights Split */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="lg:col-span-2 bg-card/40 border border-white/5 backdrop-blur-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" /> Today's Study Plan
          </h3>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5 mb-4">
            <p className="text-muted-foreground">{studyPlan?.todaysPlan || "No plan available for today."}</p>
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 mt-6">
            <BrainCircuit className="w-5 h-5 text-purple-400" /> AI Insights
          </h3>
          <div className="space-y-3">
            {timetableData.insights?.map((insight, idx) => (
              <div key={idx} className="bg-purple-400/10 border border-purple-400/20 text-purple-200 rounded-xl p-4 text-sm">
                {insight}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/40 border border-white/5 backdrop-blur-md rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-secondary" /> Upcoming
          </h3>
          <div className="space-y-4">
            {timetableData.calendarEvents?.length > 0 ? (
              timetableData.calendarEvents.map((event, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex flex-col items-center justify-center border border-white/10 flex-shrink-0">
                    <span className="text-xs text-muted-foreground font-semibold uppercase">{event.eventType}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{event.eventTitle}</h4>
                    <p className="text-xs text-muted-foreground mt-1">Due soon</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No upcoming events.</p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ title, value, color, bg, icon }) {
  return (
    <div className="p-6 rounded-2xl bg-card/40 border border-white/5 backdrop-blur-sm relative overflow-hidden group hover:border-white/10 transition-colors">
      <div className={`absolute top-0 right-0 w-24 h-24 ${bg} rounded-full blur-[30px] opacity-30 group-hover:opacity-60 transition-opacity translate-x-1/2 -translate-y-1/2`} />
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg ${bg} ${color}`}>{icon}</div>
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
