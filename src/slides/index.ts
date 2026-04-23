import Hook from "./Hook";
import Title from "./Title";
import BigIdea from "./BigIdea";
import Problem from "./Problem";
import MoneyFlow from "./MoneyFlow";
import ChapterOne from "./ChapterOne";
import MeetSarah from "./MeetSarah";
import BankRec from "./BankRec";
import AIAgent from "./AIAgent";
import PeriodClose from "./PeriodClose";
import RBAC from "./RBAC";
import MultiCurrency from "./MultiCurrency";
import Dashboard from "./Dashboard";
import ChapterTwo from "./ChapterTwo";
import Architecture from "./Architecture";
import RaceClose from "./RaceClose";
import Matrix from "./Matrix";
import Impact from "./Impact";
import Traction from "./Traction";
import Ask from "./Ask";
import Closing from "./Closing";

export interface SlideMeta {
  id: string;
  title: string;
  Component: React.ComponentType;
}

export const slides: SlideMeta[] = [
  { id: "hook", title: "Cold open · the 11pm close", Component: Hook },
  { id: "title", title: "Fintra · title reveal", Component: Title },
  { id: "big-idea", title: "What if your books closed themselves?", Component: BigIdea },
  { id: "problem", title: "The missing middle", Component: Problem },
  { id: "money-flow", title: "Money is a graph", Component: MoneyFlow },
  { id: "ch-1", title: "Chapter I · A day in her life", Component: ChapterOne },
  { id: "sarah", title: "Meet Sarah", Component: MeetSarah },
  { id: "bank-rec", title: "Bank reconciliation · 4hr → 15min", Component: BankRec },
  { id: "ai-agent", title: "AI agent · ask the ledger (interactive)", Component: AIAgent },
  { id: "period-close", title: "Period close · DB-level sentinel", Component: PeriodClose },
  { id: "rbac", title: "Granular RBAC · RLS-enforced", Component: RBAC },
  { id: "multi-currency", title: "Multi-currency · live FX", Component: MultiCurrency },
  { id: "dashboard", title: "Customizable dashboard", Component: Dashboard },
  { id: "ch-2", title: "Chapter II · Under the hood", Component: ChapterTwo },
  { id: "architecture", title: "Architecture · how it's built", Component: Architecture },
  { id: "race", title: "Race the close (interactive)", Component: RaceClose },
  { id: "matrix", title: "Why we win · competitive matrix", Component: Matrix },
  { id: "impact", title: "Financial impact · ROI", Component: Impact },
  { id: "traction", title: "Traction & roadmap", Component: Traction },
  { id: "ask", title: "The ask · $2.5M seed", Component: Ask },
  { id: "closing", title: "Sarah goes home at 6", Component: Closing },
];
