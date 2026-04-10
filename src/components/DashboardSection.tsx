import { motion } from "framer-motion";
import { Filter, BarChart3, AlertTriangle, TrendingUp } from "lucide-react";
import CaseCard, { PriorityLevel } from "./CaseCard";
import { Button } from "@/components/ui/button";

const sampleCases = [
  {
    caseNumber: "FIR/2024/MH/4521",
    title: "Sexual Assault – Minor Victim",
    type: "POCSO Act",
    priority: "critical" as PriorityLevel,
    date: "2024-03-15",
    location: "Mumbai, MH",
    accused: "Unknown Accused",
    sections: ["IPC 376", "POCSO S.4", "POCSO S.6"],
    score: 98,
  },
  {
    caseNumber: "FIR/2024/DL/7823",
    title: "Rape & Criminal Intimidation",
    type: "Criminal",
    priority: "critical" as PriorityLevel,
    date: "2024-03-14",
    location: "New Delhi",
    accused: "Accused A, B",
    sections: ["IPC 376", "IPC 506", "IPC 34"],
    score: 95,
  },
  {
    caseNumber: "FIR/2024/KA/2190",
    title: "Dowry Death Investigation",
    type: "Criminal",
    priority: "high" as PriorityLevel,
    date: "2024-03-13",
    location: "Bengaluru, KA",
    accused: "Spouse & In-laws",
    sections: ["IPC 304B", "IPC 498A", "IPC 34"],
    score: 87,
  },
  {
    caseNumber: "FIR/2024/UP/5612",
    title: "Kidnapping & Ransom Demand",
    type: "Criminal",
    priority: "high" as PriorityLevel,
    date: "2024-03-12",
    location: "Lucknow, UP",
    accused: "Gang of 4",
    sections: ["IPC 364A", "IPC 384"],
    score: 82,
  },
  {
    caseNumber: "FIR/2024/RJ/3341",
    title: "Land Encroachment Dispute",
    type: "Civil-Criminal",
    priority: "medium" as PriorityLevel,
    date: "2024-03-10",
    location: "Jaipur, RJ",
    accused: "Property Developer",
    sections: ["IPC 447", "IPC 427"],
    score: 55,
  },
  {
    caseNumber: "FIR/2024/GJ/9087",
    title: "Cheque Bounce – Business Dispute",
    type: "Financial",
    priority: "low" as PriorityLevel,
    date: "2024-03-08",
    location: "Ahmedabad, GJ",
    accused: "Business Partner",
    sections: ["NI Act S.138"],
    score: 30,
  },
];

const stats = [
  { icon: AlertTriangle, label: "Critical Cases", value: "24", color: "text-priority-critical" },
  { icon: TrendingUp, label: "High Priority", value: "67", color: "text-priority-high" },
  { icon: BarChart3, label: "Pending Review", value: "143", color: "text-gold" },
];

const DashboardSection = () => {
  return (
    <section className="py-20 bg-background relative" id="dashboard">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Case </span>
            <span className="text-gradient-gold">Priority Dashboard</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            AI-analyzed cases ranked by severity, urgency, and legal precedence
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card border border-navy-lighter"
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <div>
                <div className="font-display text-xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-body">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            {["All", "Critical", "High", "Medium", "Low"].map((filter) => (
              <Button
                key={filter}
                variant={filter === "All" ? "hero" : "ghost"}
                size="sm"
                className="text-xs font-body"
              >
                {filter}
              </Button>
            ))}
          </div>
          <Button variant="ghost" size="sm" className="text-muted-foreground font-body">
            <Filter className="w-4 h-4 mr-1" />
            Advanced Filters
          </Button>
        </div>

        {/* Case Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleCases.map((c, i) => (
            <CaseCard key={c.caseNumber} {...c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
