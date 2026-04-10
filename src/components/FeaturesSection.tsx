import { motion } from "framer-motion";
import { Brain, FileSearch, BarChart3, ShieldCheck, Clock, Gavel } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "FIR Analysis",
    description: "Deep parsing of First Information Reports to extract charges, sections, and severity indicators.",
  },
  {
    icon: Brain,
    title: "AI Prioritization",
    description: "Machine learning models trained on legal precedence to assign priority scores to each case.",
  },
  {
    icon: BarChart3,
    title: "Severity Scoring",
    description: "Multi-factor scoring considering crime type, victim vulnerability, and societal impact.",
  },
  {
    icon: ShieldCheck,
    title: "POCSO Detection",
    description: "Automatic flagging of cases involving minors under the POCSO Act for immediate escalation.",
  },
  {
    icon: Clock,
    title: "Real-time Updates",
    description: "Live case status tracking with automated alerts for priority changes and deadline approaching.",
  },
  {
    icon: Gavel,
    title: "Legal Mapping",
    description: "Maps IPC sections, BNS provisions, and special acts to standardized severity categories.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-card/50 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">How </span>
            <span className="text-gradient-gold">Anavaya Works</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Leveraging advanced NLP and legal expertise to ensure justice is served in order of urgency
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-navy-lighter bg-gradient-card hover:border-gold/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                <f.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
