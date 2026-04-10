import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Filter, BarChart3, AlertTriangle, TrendingUp } from "lucide-react";
import CaseCard from "./CaseCard";
import CaseDetailsDialog from "./CaseDetailsDialog";
import { Button } from "@/components/ui/button";
import { sampleCases, type AppCase } from "@/data/mockCases";

const filters = ["All", "Critical", "High", "Medium", "Low"] as const;
type FilterKey = (typeof filters)[number];

const stats = [
  { icon: AlertTriangle, label: "Critical Cases", value: "24", color: "text-priority-critical" },
  { icon: TrendingUp, label: "High Priority", value: "67", color: "text-priority-high" },
  { icon: BarChart3, label: "Pending Review", value: "143", color: "text-gold" },
];

const DashboardSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [selectedCase, setSelectedCase] = useState<AppCase | null>(null);

  const filteredCases = useMemo(
    () =>
      activeFilter === "All"
        ? sampleCases
        : sampleCases.filter((caseItem) => caseItem.priority === activeFilter.toLowerCase()),
    [activeFilter],
  );

  const visibleCases = useMemo(() => filteredCases.slice(0, 18), [filteredCases]);

  const sectionCounts = useMemo(
    () =>
      Object.entries(
        sampleCases.reduce((acc, caseItem) => {
          caseItem.sections.forEach((section) => {
            acc[section] = (acc[section] ?? 0) + 1;
          });
          return acc;
        }, {} as Record<string, number>),
      ).sort((a, b) => b[1] - a[1]).slice(0, 4),
    [],
  );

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
            AI-analyzed cases ranked by severity, urgency, and legal precedence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
        >
          {sectionCounts.map(([section, count]) => (
            <div
              key={section}
              className="rounded-3xl border border-navy-lighter bg-card p-5 text-center"
            >
              <div className="text-sm text-muted-foreground mb-2">{section}</div>
              <div className="text-2xl font-display font-bold text-foreground">{count}</div>
              <div className="text-xs uppercase text-gold tracking-[0.2em] mt-1">
                sample FIRs
              </div>
            </div>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-8"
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

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-10">
          <div>
            <p className="text-muted-foreground font-body">
              Showing {visibleCases.length} of {filteredCases.length} matching cases.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={filter === activeFilter ? "hero" : "ghost"}
                size="sm"
                className="text-xs font-body"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCases.length > 0 ? (
            visibleCases.map((caseItem, index) => (
              <CaseCard
                key={caseItem.caseNumber}
                {...caseItem}
                index={index}
                onClick={() => setSelectedCase(caseItem)}
              />
            ))
          ) : (
            <div className="col-span-full rounded-3xl border border-navy-lighter bg-card p-10 text-center text-muted-foreground">
              No cases match this filter yet. Try another priority.
            </div>
          )}
        </div>
        {filteredCases.length > visibleCases.length && (
          <div className="mt-4 text-xs text-muted-foreground">
            Showing the first {visibleCases.length} results. Use the filter buttons to narrow the dataset.
          </div>
        )}
      </div>

      <CaseDetailsDialog
        caseData={selectedCase}
        open={Boolean(selectedCase)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCase(null);
          }
        }}
      />
    </section>
  );
};

export default DashboardSection;
