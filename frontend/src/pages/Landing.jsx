import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import bgImage from "../assets/bg-ai.png";
import { ArrowRight, BrainCircuit, GraduationCap, LineChart, MessageSquareCode } from "lucide-react";

export default function Landing() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground">
      {/* Background Image Setup */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center bg-no-repeat pointer-events-none mix-blend-screen"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-background" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-white">EngiBrain AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors text-white">
            Sign In
          </Link>
          <Link to="/register" className="px-5 py-2 text-sm font-medium text-white bg-primary rounded-full hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(124,58,237,0.5)]">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md mb-8">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-sm font-medium text-primary-foreground">v2.0 Gemini Pro Integration Live</span>
          </div>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          The Ultimate AI Assistant for <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Engineering Students
          </span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Automatically analyze timetables, identify subjects, get personalized resources, and master engineering concepts with our advanced AI tutor.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Link to="/register" className="group flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)]">
            Start Learning Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#features" className="px-8 py-4 text-base font-semibold text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all backdrop-blur-md">
            Explore Features
          </a>
        </motion.div>
      </main>

      {/* Features Grid */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-8 py-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard 
          icon={<MessageSquareCode className="w-8 h-8 text-secondary" />}
          title="AI Chat Tutor"
          description="A specialized AI tutor that writes code, solves numericals, and explains complex algorithms in simple terms."
          delay={0.4}
        />
        <FeatureCard 
          icon={<GraduationCap className="w-8 h-8 text-primary" />}
          title="Resource Recommendation"
          description="Get personalized notes, PDFs, PPTs, and curated YouTube video links based on your college syllabus."
          delay={0.5}
        />
        <FeatureCard 
          icon={<LineChart className="w-8 h-8 text-blue-400" />}
          title="Smart Analytics"
          description="Track your learning streak, weak subjects, and study hours with beautiful interactive dashboards."
          delay={0.6}
        />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <motion.div 
      className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl hover:bg-white/[0.04] transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
