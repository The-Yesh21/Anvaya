import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AppCase } from "@/data/dataset";
import { Clock, MapPin, User, FileText, Scale, Shield, Gavel } from "lucide-react";

interface CaseDetailsDialogProps {
  caseData: AppCase | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CaseDetailsDialog = ({ caseData, open, onOpenChange }: CaseDetailsDialogProps) => {
  if (!caseData) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{caseData.title}</DialogTitle>
          <DialogDescription>
            {caseData.caseNumber} • {caseData.location}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={caseData.priority}>{caseData.priority}</Badge>
            <div className="rounded-full border border-navy-lighter bg-card px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {caseData.type}
            </div>
            <div className="rounded-full border border-navy-lighter bg-card px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Score: {caseData.score}
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{caseData.summary}</p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-navy-lighter bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                <FileText className="h-4 w-4 text-gold" /> Case metadata
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground">Docket:</span> {caseData.docket || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Court:</span> {caseData.court || "Unknown"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Court citation:</span> {caseData.courtCitation || "N/A"}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-navy-lighter bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                <Gavel className="h-4 w-4 text-gold" /> Legal context
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground">Issue area:</span> {caseData.issueArea || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Law type:</span> {caseData.lawType || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Jurisdiction:</span> {caseData.jurisdiction || "N/A"}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-navy-lighter bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                <User className="h-4 w-4 text-gold" /> Parties
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground">Petitioner:</span> {caseData.petitioner || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Respondent:</span> {caseData.respondent || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Decision:</span> {caseData.caseDisposition || "N/A"}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-navy-lighter bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                <Scale className="h-4 w-4 text-gold" /> Voting summary
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground">Majority votes:</span> {caseData.majorityVotes || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Minority votes:</span> {caseData.minorityVotes || "N/A"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Direction:</span> {caseData.decisionDirection || "N/A"}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
              <Shield className="h-4 w-4 text-gold" /> Sections
            </div>
            <div className="flex flex-wrap gap-2">
              {caseData.sections.map((section) => (
                <span key={section} className="rounded-full border border-navy-lighter bg-card px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {section}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <DialogClose asChild>
              <Button variant="ghost" size="sm">
                Close
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CaseDetailsDialog;
