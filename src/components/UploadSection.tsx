import { motion } from "framer-motion";
import { UploadCloud, FileText, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { uploadCases } from "@/data/mockCases";

const mockFIRs = uploadCases;

const UploadSection = () => {
  return (
    <section id="upload-fir" className="py-20 bg-navy-light/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/20 bg-gold/5 text-gold mb-6">
            <UploadCloud className="w-4 h-4" />
            <span className="text-sm font-body">Upload FIR</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Mock FIR </span>
            <span className="text-gradient-gold">Case Examples</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            These sample FIRs demonstrate how Anavaya classifies cases by legal sections, victim profile, and urgency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockFIRs.map((fir) => (
            <motion.div
              key={fir.caseNumber}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-navy-lighter bg-card p-6"
            >
              <Card className="bg-transparent border-none shadow-none p-0">
                <CardHeader className="p-0 pb-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-2">
                        <FileText className="w-3.5 h-3.5" />
                        {fir.caseNumber}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {fir.title}
                      </h3>
                    </div>
                    <Badge variant={fir.priority as any}>{fir.priority}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{fir.summary}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {fir.sections.map((section) => (
                      <span
                        key={section}
                        className="text-[10px] px-2 py-1 rounded-full border border-navy-lighter text-muted-foreground"
                      >
                        {section}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs uppercase text-gold tracking-[0.2em] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    Verified sample data
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UploadSection;
