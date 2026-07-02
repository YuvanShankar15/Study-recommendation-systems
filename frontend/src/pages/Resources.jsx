import { useState } from "react";
import { motion } from "framer-motion";
import { useTimetable } from "../context/TimetableContext";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Library, 
  Video, 
  FileText, 
  PlayCircle, 
  Bookmark,
  AlertCircle,
  GitBranch,
  Code,
  Files
} from "lucide-react";

export default function Resources() {
  const { timetableData } = useTimetable();
  const [activeTab, setActiveTab] = useState("textbooks");

  if (!timetableData) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
        <h2 className="text-xl font-semibold text-white">No Resources Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">Upload a timetable first to extract and view study resources.</p>
        <Link to="/timetable" className="mt-6 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl font-medium transition-colors">
          Go to Upload
        </Link>
      </div>
    );
  }

  const { resources } = timetableData;

  const categories = [
    { id: "textbooks", label: "Textbooks", icon: BookOpen, color: "text-blue-400" },
    { id: "referenceBooks", label: "Reference Books", icon: Library, color: "text-indigo-400" },
    { id: "notes", label: "Notes", icon: FileText, color: "text-yellow-400" },
    { id: "youtube", label: "YouTube", icon: PlayCircle, color: "text-red-400" },
    { id: "nptel", label: "NPTEL / SWAYAM", icon: Video, color: "text-green-400" },
    { id: "github", label: "GitHub", icon: GitBranch, color: "text-gray-300" },
    { id: "codingPlatforms", label: "Coding Platforms", icon: Code, color: "text-orange-400" },
    { id: "previousYearPapers", label: "PYQs", icon: Files, color: "text-purple-400" }
  ];

  const getResourceList = (categoryId) => {
    if (!resources) return [];
    if (categoryId === "nptel") {
      return [...(resources.nptel || []), ...(resources.swayam || [])];
    }
    return resources[categoryId] || [];
  };

  const currentResources = getResourceList(activeTab);
  const activeCategory = categories.find(c => c.id === activeTab);
  const ActiveIcon = activeCategory?.icon || Bookmark;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card/40 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Library className="text-secondary w-7 h-7" />
            Curated Study Resources
          </h1>
          <p className="text-muted-foreground mt-1">Recommended materials for {timetableData.university?.value || "your university"}.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Tabs Sidebar */}
        <div className="lg:col-span-1 bg-card/40 border border-white/5 rounded-2xl p-4 backdrop-blur-md sticky top-24">
          <nav className="space-y-1">
            {categories.map((category) => {
              const isActive = activeTab === category.id;
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                    isActive 
                      ? "bg-white/10 text-white" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? category.color : "opacity-70"}`} />
                  {category.label}
                  {isActive && (
                    <span className="ml-auto bg-primary/20 text-primary text-xs py-0.5 px-2 rounded-full">
                      {currentResources.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Resources Grid */}
        <div className="lg:col-span-3">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <ActiveIcon className={`w-5 h-5 ${activeCategory?.color}`} />
            {activeCategory?.label}
          </h2>
          
          {currentResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentResources.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-card/40 border border-white/5 hover:border-white/20 rounded-xl p-5 backdrop-blur-md transition-all group flex items-start gap-4 cursor-pointer"
                >
                  <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors ${activeCategory?.color}`}>
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white leading-snug mb-1 group-hover:text-primary transition-colors">{item}</h3>
                    <p className="text-xs text-muted-foreground">Click to view resource</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-card/20 border border-white/5 rounded-2xl border-dashed">
              <Files className="w-10 h-10 text-muted-foreground mb-3 opacity-30" />
              <p className="text-muted-foreground">No resources found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
