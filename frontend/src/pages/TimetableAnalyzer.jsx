import { useState } from "react";
import { motion } from "framer-motion";
import { useTimetable } from "../context/TimetableContext";
import { 
  UploadCloud, 
  FileImage, 
  FileText, 
  Loader2, 
  Sparkles,
  CalendarDays,
  Info,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TimetableAnalyzer() {
  const { timetableData, updateTimetableData, loadMockData } = useTimetable();
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('timetable', file);

      const response = await fetch('http://localhost:5000/api/timetable/analyze', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success && result.data) {
        updateTimetableData(result.data);
      } else {
        console.error("Analysis failed:", result.message);
        loadMockData(); // Fallback to mock data if analysis failed
      }
    } catch (error) {
      console.error("Error analyzing timetable:", error);
      loadMockData(); // Fallback to mock data if backend isn't reachable
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetState = () => {
    setFile(null);
    updateTimetableData(null);
  };

  // Find subject details based on code
  const getSubjectDetails = (code) => {
    if (!timetableData) return { subjectName: "Unknown", faculty: "Unknown", type: "Unknown" };
    const sub = timetableData.subjects?.find(s => s.subjectCode === code);
    const lab = timetableData.labs?.find(l => l.subjectCode === code);
    return sub || lab || { subjectName: "Unknown", faculty: "Unknown", type: "Unknown" };
  };

  const exportToICS = () => {
    if (!timetableData?.schedule) return;
    
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Learnify AI//Timetable//EN\n";
    
    // Simplistic ICS generation for mock purposes
    timetableData.schedule.forEach((cls, idx) => {
      const details = getSubjectDetails(cls.subjectCode);
      // Map day to a sample date in the future for demo purposes
      const dtstart = `2023101${idx}T090000Z`;
      const dtend = `2023101${idx}T100000Z`;
      
      icsContent += "BEGIN:VEVENT\n";
      icsContent += `SUMMARY:${details.subjectName} (${cls.type})\n`;
      icsContent += `DTSTART:${dtstart}\n`;
      icsContent += `DTEND:${dtend}\n`;
      icsContent += `LOCATION:${details.faculty || 'TBD'}\n`;
      icsContent += "END:VEVENT\n";
    });
    
    icsContent += "END:VCALENDAR";
    
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'timetable.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!timetableData) {
    return (
      <div className="flex-1 text-foreground relative h-full flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto relative z-10 text-center">
          <div className="mb-8">
            <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
              <Sparkles className="text-secondary w-8 h-8" /> 
              Analyze New Timetable
            </h1>
            <p className="text-muted-foreground mt-2">Upload your college timetable to generate an AI-powered dashboard.</p>
          </div>

          <motion.div 
            className={`border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center transition-all bg-card/40 backdrop-blur-md
              ${isDragging ? "border-primary bg-primary/5" : "border-white/10 hover:border-white/20"}
              ${isAnalyzing ? "opacity-50 pointer-events-none" : ""}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {isAnalyzing ? (
              <div className="flex flex-col items-center">
                <Loader2 className="w-16 h-16 text-primary animate-spin mb-4" />
                <h3 className="text-xl font-semibold mb-2">Analyzing Document...</h3>
                <p className="text-muted-foreground">Extracting subjects and schedule using Learnify AI</p>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  {file ? (
                    file.type.includes('pdf') ? <FileText className="w-10 h-10 text-primary" /> : <FileImage className="w-10 h-10 text-primary" />
                  ) : (
                    <UploadCloud className="w-10 h-10 text-primary" />
                  )}
                </div>
                
                <h3 className="text-xl font-semibold mb-2">
                  {file ? file.name : "Drag & Drop your timetable here"}
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  {file ? `Size: ${(file.size / 1024 / 1024).toFixed(2)} MB` : "Supports PNG, JPEG, and PDF up to 10MB"}
                </p>

                {!file ? (
                  <div>
                    <input 
                      type="file" 
                      id="file-upload" 
                      className="hidden" 
                      accept=".png,.jpg,.jpeg,.pdf"
                      onChange={handleFileChange}
                    />
                    <label 
                      htmlFor="file-upload" 
                      className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-medium cursor-pointer transition-colors inline-block text-white"
                    >
                      Browse Files
                    </label>
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white" onClick={resetState}>
                      Cancel
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90 text-white gap-2 shadow-[0_0_15px_rgba(124,58,237,0.3)]" onClick={handleAnalyze}>
                      <Sparkles className="w-4 h-4" />
                      Analyze Now
                    </Button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  // Generate a structured grid from the mock schedule
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card/40 border border-white/5 p-4 rounded-2xl backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-primary" />
            Weekly Timetable
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Interactive view of your classes and labs</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white gap-2" onClick={exportToICS}>
            <Download className="w-4 h-4" /> Export ICS
          </Button>
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white" onClick={resetState}>
            Upload New Timetable
          </Button>
        </div>
      </div>

      {timetableData.issues && timetableData.issues.length > 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-200 rounded-xl p-4 flex items-start gap-3 text-sm">
          <Info className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
          <div>
            <strong>AI Schedule Warnings:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {timetableData.issues.map((issue, idx) => (
                <li key={idx}>{issue}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Grid View */}
      <div className="overflow-x-auto bg-card/40 border border-white/5 rounded-2xl backdrop-blur-md p-6">
        <div className="min-w-[800px]">
          {days.map((day) => {
            const dayClasses = timetableData.schedule?.filter(c => c.day === day) || [];
            if (dayClasses.length === 0) return null;
            
            return (
              <div key={day} className="mb-6 last:mb-0">
                <h3 className="text-lg font-semibold text-white mb-3 capitalize border-b border-white/5 pb-2">{day}</h3>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {dayClasses.map((cls, idx) => {
                    const details = getSubjectDetails(cls.subjectCode);
                    const isLab = cls.type === "Lab";
                    
                    return (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`
                          flex-shrink-0 w-64 p-4 rounded-xl border relative overflow-hidden group cursor-pointer transition-colors
                          ${isLab 
                            ? "bg-orange-500/10 border-orange-500/20 hover:border-orange-500/40" 
                            : "bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40"}
                        `}
                      >
                        <div className={`absolute top-0 left-0 w-1 h-full ${isLab ? "bg-orange-500" : "bg-blue-500"}`} />
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${isLab ? "bg-orange-500/20 text-orange-300" : "bg-blue-500/20 text-blue-300"}`}>
                            {cls.time}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground">{cls.subjectCode}</span>
                        </div>
                        <h4 className="font-semibold text-white text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                          {details.subjectName}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {details.faculty}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
