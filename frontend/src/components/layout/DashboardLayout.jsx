import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { 
  BookOpen, 
  BrainCircuit, 
  Calendar, 
  ChevronDown, 
  Home, 
  LineChart, 
  LogOut, 
  MessageSquareCode, 
  Settings, 
  User,
  LayoutDashboard,
  CalendarDays,
  FileText,
  ListTodo,
  PieChart
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", href: "/dashboard" },
    { icon: <CalendarDays className="w-5 h-5" />, label: "Timetable", href: "/timetable" },
    { icon: <BookOpen className="w-5 h-5" />, label: "Subjects", href: "/subjects" },
    { icon: <FileText className="w-5 h-5" />, label: "Resources", href: "/resources" },
    { icon: <ListTodo className="w-5 h-5" />, label: "Study Planner", href: "/planner" },
    { icon: <PieChart className="w-5 h-5" />, label: "Analytics", href: "/analytics" },
    { icon: <MessageSquareCode className="w-5 h-5" />, label: "AI Chat", href: "/chat" },
  ];

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* Sidebar */}
      <aside className="w-64 bg-card/50 border-r border-white/5 backdrop-blur-xl flex flex-col fixed inset-y-0 z-20">
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-white">Learnify AI</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item, i) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link 
                key={i} 
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? "bg-primary/20 text-primary font-medium" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen relative overflow-hidden">
        {/* Background glow for main area */}
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

        {/* Top Header */}
        <header className="h-20 border-b border-white/5 bg-background/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold text-white capitalize">
              {location.pathname.split("/")[1] || "Dashboard"}
            </h1>
            <p className="text-sm text-muted-foreground">Welcome back, {user?.name || "Student"}!</p>
          </div>
          
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 hover:bg-white/5 p-2 rounded-xl transition-colors outline-none">
                <Avatar className="w-9 h-9 border border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {user?.name?.substring(0, 2).toUpperCase() || "ST"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start hidden sm:flex">
                  <span className="text-sm font-medium text-white">{user?.name || "Student User"}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-white/10 text-white">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">
                  <User className="w-4 h-4 mr-2 text-muted-foreground" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">
                  <Settings className="w-4 h-4 mr-2 text-muted-foreground" /> Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem onClick={logout} className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer">
                  <LogOut className="w-4 h-4 mr-2" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 relative z-0 flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
