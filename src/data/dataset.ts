import { PriorityLevel } from "@/components/CaseCard";
import csvRaw from "../../database.csv?raw";

export interface AppCase {
  caseNumber: string;
  title: string;
  type: string;
  priority: PriorityLevel;
  date: string;
  location: string;
  accused: string;
  sections: string[];
  score: number;
  summary: string;
  caseId: string;
  docket: string;
  court: string;
  courtCitation: string;
  lawType: string;
  issueArea: string;
  petitioner: string;
  respondent: string;
  majorityVotes: string;
  minorityVotes: string;
  decisionDirection: string;
  partyWinning: string;
  jurisdiction: string;
  caseDisposition: string;
}

const parseCsv = (text: string) => {
  const rows: string[][] = [];
  let current = "";
  let inQuotes = false;
  let row: string[] = [];

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];

    if (char === '"') {
      if (inQuotes && text[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === ',' && !inQuotes) {
      row.push(current);
      current = "";
      continue;
    }

    if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && text[i + 1] === '\n') {
        i += 1;
      }
      row.push(current);
      rows.push(row);
      row = [];
      current = "";
      continue;
    }

    current += char;
  }

  if (current.length > 0 || row.length > 0) {
    row.push(current);
    rows.push(row);
  }

  return rows;
};

const normalize = (value: string | undefined) => (value ?? "").trim();
const toNumber = (value: string | undefined) => {
  const parsed = Number((value ?? "").trim());
  return Number.isFinite(parsed) ? parsed : 0;
};

const getPriority = (issueArea: string, lawType: string) => {
  const normalized = `${issueArea} ${lawType}`.toLowerCase();

  if (/civil|constitutional|criminal|rights|antitrust|commerce|crime|tax|federal/.test(normalized)) {
    return "critical" as PriorityLevel;
  }

  if (/regulatory|environmental|energy|finance|business|labor|property|land|tribal/.test(normalized)) {
    return "high" as PriorityLevel;
  }

  if (/administrative|social|family|health|insurance|patent|labor|employment/.test(normalized)) {
    return "medium" as PriorityLevel;
  }

  return "low" as PriorityLevel;
};

const getScore = (majorityVotes: string, minorityVotes: string, direction: string) => {
  const majority = toNumber(majorityVotes) || 5;
  const minority = toNumber(minorityVotes) || 3;
  const dir = toNumber(direction);
  const score = Math.max(10, Math.min(100, Math.round(50 + (majority - minority) * 4 + dir * 2)));
  return score;
};

const rows = parseCsv(csvRaw);
const header = rows[0].map((column) => normalize(column));

const allCases = rows.slice(1).reduce<AppCase[]>((acc, row) => {
  if (row.every((cell) => normalize(cell) === "")) {
    return acc;
  }

  const paddedRow = row.length < header.length ? [...row, ...Array(header.length - row.length).fill("")] : row;
  const entry = Object.fromEntries(header.map((column, index) => [column, normalize(paddedRow[index])]));

  const caseNumber = entry.case_id || entry.docket || "N/A";
  const title = entry.case_name || caseNumber;
  const type = entry.issue_area || entry.law_type || "Legal Case";
  const priority = getPriority(entry.issue_area, entry.law_type);
  const date = entry.date_decision || entry.date_argument || "Unknown";
  const location = entry.court || entry.case_origin || entry.case_origin_state || "U.S. Supreme Court";
  const accused = entry.respondent || entry.petitioner || "Unknown";
  const sections = [entry.law_type, entry.issue_area, entry.jurisdiction].filter(Boolean);
  const score = getScore(entry.majority_votes, entry.minority_votes, entry.decision_direction);
  const summary = `${type} case decided on ${date} with a ${entry.majority_votes || "?"}-${entry.minority_votes || "?"} vote split. ${entry.petitioner ? `Petitioner: ${entry.petitioner}. ` : ""}${entry.respondent ? `Respondent: ${entry.respondent}.` : ""}`;

  acc.push({
    caseNumber,
    title,
    type,
    priority,
    date,
    location,
    accused,
    sections,
    score,
    summary,
    caseId: entry.case_id || "",
    docket: entry.docket || "",
    court: entry.court || "",
    courtCitation: entry.court_citation || "",
    lawType: entry.law_type || "",
    issueArea: entry.issue_area || "",
    petitioner: entry.petitioner || "",
    respondent: entry.respondent || "",
    majorityVotes: entry.majority_votes || "",
    minorityVotes: entry.minority_votes || "",
    decisionDirection: entry.decision_direction || "",
    partyWinning: entry.party_winning || "",
    jurisdiction: entry.jurisdiction || "",
    caseDisposition: entry.case_disposition || "",
  });

  return acc;
}, []);

export const datasetCases = allCases;
export const uploadCases = datasetCases.slice(0, 6);
