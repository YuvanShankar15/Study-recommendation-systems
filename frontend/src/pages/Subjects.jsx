import { motion } from "framer-motion";
import { useTimetable } from "../context/TimetableContext";
import { BookOpen, AlertCircle, ChevronRight, GraduationCap, Link2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Subjects() {
  const { timetableData } = useTimetable();

  if (!timetableData) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
        <h2 className="text-xl font-semibold text-white">No Subjects Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">Upload a timetable first to extract and view your subjects.</p>
        <Link to="/timetable" className="mt-6 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl font-medium transition-colors">
          Go to Upload
        </Link>
      </div>
    );
  }

  const allSubjects = [
    ...(timetableData.subjects || []),
    ...(timetableData.labs || [])
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card/40 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-primary" />
            Subject Explorer
          </h1>
          <p className="text-muted-foreground mt-1">Explore syllabus, resources, and insights for your subjects.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allSubjects.map((subject, idx) => {
          const isLab = subject.type === "Lab" || subject.subjectCode?.includes('L');
          const isPriority = timetableData.priorityRanking?.includes(subject.subjectCode);

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card/40 border border-white/5 hover:border-white/20 rounded-2xl p-6 backdrop-blur-md transition-all group relative overflow-hidden flex flex-col"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[40px] opacity-20 -translate-y-1/2 translate-x-1/2 ${isLab ? "bg-orange-500" : "bg-blue-500"}`} />
              
              <div className="flex justify-between items-start mb-4 relative z-10">
                <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${isLab ? "bg-orange-500/20 text-orange-400" : "bg-blue-500/20 text-blue-400"}`}>
                  {isLab ? "Laboratory" : "Theory"}
                </span>
                {isPriority && (
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-red-500/20 text-red-400">
                    High Priority
                  </span>
                )}
              </div>
              
              <div className="flex-1 relative z-10">
                <h2 className="text-xl font-bold text-white mb-1 line-clamp-2">{subject.subjectName}</h2>
                <div className="flex gap-3 text-sm text-muted-foreground mb-4">
                  <span className="font-mono">{subject.subjectCode}</span>
                  {subject.credits && <span>• {subject.credits} Credits</span>}
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 rounded-lg p-3 border border-white/5">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  <span className="truncate">{subject.faculty || "Faculty unassigned"}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex gap-3 relative z-10">
                <Link to={`/resources?subject=${subject.subjectCode}`} className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 py-2 rounded-xl text-center text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  <Link2 className="w-4 h-4" /> Resources
                </Link>
                <button className="flex-1 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 py-2 rounded-xl text-center text-sm font-medium transition-colors flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white">
                  Details <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
