import { ROADMAP } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { StatusBadge } from "@/components/prd/Badge";

const phaseColors = [
  { bg: "bg-slate-600", light: "bg-slate-50", border: "border-slate-200" },
  { bg: "bg-blue-600", light: "bg-blue-50", border: "border-blue-200" },
  { bg: "bg-purple-600", light: "bg-purple-50", border: "border-purple-200" },
  { bg: "bg-emerald-600", light: "bg-emerald-50", border: "border-emerald-200" },
];

const statusVariant: Record<string, "neutral" | "info" | "success" | "warning"> = {
  Planning: "neutral",
  Planned: "info",
  Future: "success",
};

export function Roadmap() {
  return (
    <div>
      <SectionHeader
        id="roadmap"
        title="Roadmap & Milestones"
        subtitle="Phased delivery plan from infrastructure to intelligent optimization"
      />

      <div className="space-y-6">
        {ROADMAP.map((phase, i) => (
          <div key={i} className={`border ${phaseColors[i].border} ${phaseColors[i].light} rounded-xl p-5`}>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className={`${phaseColors[i].bg} text-white text-xs font-bold px-2.5 py-1 rounded-lg`}>
                  {phase.phase}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{phase.name}</h3>
                  <p className="text-xs text-slate-500">{phase.duration}</p>
                </div>
              </div>
              <StatusBadge label={phase.status} variant={statusVariant[phase.status] ?? "neutral"} />
            </div>
            <ul className="space-y-2">
              {phase.milestones.map((milestone, j) => (
                <li key={j} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex-shrink-0 w-4 h-4 bg-white border border-slate-300 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">
                    {j + 1}
                  </span>
                  <span className="text-xs text-slate-700 leading-relaxed">{milestone}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-slate-900 rounded-xl p-5 text-white">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Total Timeline</h3>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden flex">
            <div className="w-[15%] bg-slate-400 rounded-l-full" title="Phase 0" />
            <div className="w-[25%] bg-blue-500" title="Phase 1" />
            <div className="w-[30%] bg-purple-500" title="Phase 2" />
            <div className="w-[30%] bg-emerald-500 rounded-r-full" title="Phase 3" />
          </div>
          <span className="text-sm font-semibold text-white flex-shrink-0">20 Months</span>
        </div>
        <div className="flex gap-4 mt-3">
          {["Phase 0 (3mo)", "Phase 1 (5mo)", "Phase 2 (6mo)", "Phase 3 (6mo)"].map((label, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${["bg-slate-400", "bg-blue-500", "bg-purple-500", "bg-emerald-500"][i]}`} />
              <span className="text-xs text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
