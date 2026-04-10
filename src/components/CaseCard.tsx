import { motion } from "framer-motion";
import { FileText, Clock, MapPin, User } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type PriorityLevel = "critical" | "high" | "medium" | "low";

interface CaseCardProps {
  caseNumber: string;
  title: string;
  type: string;
  priority: PriorityLevel;
  date: string;
  location: string;
  accused: string;
  sections: string[];
  score: number;
  index?: number;
  onClick?: () => void;
}

const priorityConfig: Record<PriorityLevel, { label: string; variant: "critical" | "high" | "medium" | "low" }> = {
  critical: { label: "Critical", variant: "critical" },
  high: { label: "High", variant: "high" },
  medium: { label: "Medium", variant: "medium" },
  low: { label: "Low", variant: "low" },
};

const CaseCard = ({
  caseNumber,
  title,
  type,
  priority,
  date,
  location,
  accused,
  sections,
  score,
  index = 0,
  onClick,
}: CaseCardProps) => {
  const config = priorityConfig[priority];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          onClick();
        }
      }}
    >
      <Card className="bg-gradient-card border-navy-lighter hover:border-gold/30 transition-all duration-300 shadow-card hover:shadow-gold group cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-gold" />
                <span className="text-xs text-muted-foreground font-body">{caseNumber}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-gold transition-colors">
                {title}
              </h3>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge variant={config.variant}>{config.label}</Badge>
              <span className="text-xs text-muted-foreground font-body">{type}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Priority score bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1 font-body">
              <span>Priority Score</span>
              <span className="text-gold font-semibold">{score}/100</span>
            </div>
            <div className="h-1.5 bg-navy-lighter rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `hsl(var(--priority-${priority}))`,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              />
            </div>
          </div>

          {/* Meta info */}
          <div className="grid grid-cols-2 gap-3 text-sm font-body">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground col-span-2">
              <User className="w-3.5 h-3.5" />
              <span>{accused}</span>
            </div>
          </div>

          {/* IPC Sections */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {sections.map((s) => (
              <span
                key={s}
                className="text-[10px] px-2 py-0.5 rounded-full border border-navy-lighter text-muted-foreground font-body"
              >
                {s}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CaseCard;
