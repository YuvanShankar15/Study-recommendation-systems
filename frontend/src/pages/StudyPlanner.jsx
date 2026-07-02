import { motion } from "framer-motion";
import { useTimetable } from "../context/TimetableContext";
import { Link } from "react-router-dom";
import { 
  CalendarCheck, 
  AlertCircle, 
  Clock, 
  Calendar, 
  Target, 
  CheckCircle2, 
  TrendingUp,
  BookOpen
} from "lucide-react";

export default function StudyPlanner() {
  const { timetableData } = useTimetable();

  if (!timetableData) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
        <h2 className="text-xl font-semibold text-white">No Study Plan Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">Upload a timetable first to let AI generate your personalized study plan.</p>
        <Link to="/timetable" className="mt-6 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl font-medium transition-colors">
          Go to Upload
        </Link>
      </div>
    );
  }

  const { studyPlan, priorityRanking } = timetableData;

  const planSections = [
    { title: "Today's Focus", icon: Clock, content: studyPlan?.todaysPlan, color: "text-blue-400", bg: "bg-blue-400/10" },
    { title: "Tomorrow's Goals", icon: Target, content: studyPlan?.tomorrowsPlan, color: "text-orange-400", bg: "bg-orange-400/10" },
    { title: "Weekly Objectives", icon: Calendar, content: studyPlan?.weeklyPlan, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { title: "Monthly Milestones", icon: TrendingUp, content: studyPlan?.monthlyPlan, color: "text-purple-400", bg: "bg-purple-400/10" },
    { title: "Semester Strategy", icon: BookOpen, content: studyPlan?.semesterPlan, color: "text-pink-400", bg: "bg-pink-400/10" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card/40 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <CalendarCheck className="text-primary w-7 h-7" />
            AI Study Planner
          </h1>
          <p className="text-muted-foreground mt-1">Your personalized, automated study strategy generated from your timetable.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Plan Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {planSections.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[50px] opacity-20 -translate-y-1/2 translate-x-1/2 ${section.bg}`} />
              
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <section.icon className={`w-5 h-5 ${section.color}`} />
                {section.title}
              </h3>
              
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 text-muted-foreground">
                <p className="leading-relaxed">{section.content || "No plan available for this timeframe."}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Priority List & Habits */}
        <div className="space-y-6">
          <div className="bg-card/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md sticky top-24">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              Priority Subjects
            </h3>
            
            <div className="space-y-3">
              {priorityRanking && priorityRanking.length > 0 ? (
                priorityRanking.map((code, idx) => {
                  const sub = timetableData.subjects?.find(s => s.subjectCode === code) || timetableData.labs?.find(l => l.subjectCode === code);
                  return (
                    <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">{sub?.subjectName || code}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{code}</p>
                      </div>
                      <span className="w-6 h-6 rounded-full bg-red-400/20 text-red-400 flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-muted-foreground">No priority subjects identified.</p>
              )}
            </div>

            <h3 className="text-lg font-semibold text-white mt-8 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Daily Checklist
            </h3>
            <div className="space-y-2">
              {["Review today's lectures", "Complete assigned homework", "Prepare for tomorrow's lab"].map((task, idx) => (
                <label key={idx} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-transparent text-primary focus:ring-primary focus:ring-offset-0" />
                  <span className="text-sm text-muted-foreground">{task}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
