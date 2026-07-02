import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useTimetable } from "../context/TimetableContext";
import { 
  MessageSquareCode, 
  Send, 
  Bot, 
  User,
  Loader2,
  Sparkles,
  AlertCircle
} from "lucide-react";

export default function AIChatAssistant() {
  const { timetableData } = useTimetable();
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm Learnify AI. Ask me anything about your timetable, syllabus, or study plan." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    // Simulate API call to Learnify AI
    setTimeout(() => {
      let aiResponse = "I couldn't find specific information for that query. Try asking about your schedule, subjects, or resources.";
      
      const lowerQuery = userMessage.toLowerCase();
      
      if (lowerQuery.includes("hello") || lowerQuery.includes("hi")) {
        aiResponse = "Hello! How can I help you with your studies today?";
      } else if (lowerQuery.includes("priority") || lowerQuery.includes("focus")) {
        aiResponse = `Based on your schedule, you should focus on ${timetableData?.priorityRanking?.join(', ')}.`;
      } else if (lowerQuery.includes("next class") || lowerQuery.includes("schedule")) {
        aiResponse = "You have Theory for 18CS51 on Monday at 09:00 - 10:00.";
      } else if (lowerQuery.includes("credits") || lowerQuery.includes("workload")) {
        aiResponse = `You are taking a total of ${timetableData?.analytics?.credits || 0} credits this semester across ${timetableData?.analytics?.totalSubjects || 0} subjects.`;
      }

      if (!timetableData) {
        aiResponse = "I can answer better if you upload your timetable first!";
      }

      setMessages(prev => [...prev, { role: "assistant", content: aiResponse }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="flex justify-between items-center bg-card/40 border border-white/5 p-6 rounded-t-2xl backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <MessageSquareCode className="text-primary w-7 h-7" />
            Learnify AI Tutor
          </h1>
          <p className="text-muted-foreground mt-1">24/7 academic assistance based on your timetable.</p>
        </div>
      </div>

      <div className="flex-1 bg-card/20 border-x border-white/5 overflow-y-auto p-6 space-y-6 flex flex-col backdrop-blur-sm">
        {!timetableData && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex items-start gap-3 mb-4">
            <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-200">
              You haven't uploaded a timetable yet. The AI can only provide general assistance until you upload one in the Timetable Analyzer.
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 max-w-[80%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === "user" 
                ? "bg-primary/20 text-primary border border-primary/30" 
                : "bg-white/10 text-white border border-white/20"
            }`}>
              {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            
            <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === "user" 
                ? "bg-primary text-white rounded-tr-sm shadow-[0_4px_15px_rgba(124,58,237,0.3)]" 
                : "bg-card border border-white/10 text-white rounded-tl-sm backdrop-blur-md"
            }`}>
              {msg.content}
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4 max-w-[80%] mr-auto"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="p-4 rounded-2xl bg-card border border-white/10 text-white rounded-tl-sm flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Learnify AI is thinking...</span>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-card/40 border border-white/5 p-4 rounded-b-2xl backdrop-blur-md">
        <form onSubmit={handleSubmit} className="flex gap-3 relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your next class, syllabus, or schedule..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isLoading}
            className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(124,58,237,0.3)]"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
