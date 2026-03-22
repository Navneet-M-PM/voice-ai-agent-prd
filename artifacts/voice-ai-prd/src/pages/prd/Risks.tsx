import { RISKS } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { PriBadge } from "@/components/prd/Badge";

export function Risks() {
  return (
    <div>
      <SectionHeader
        id="risks"
        title="Risks & Mitigations"
        subtitle="Identified risks, their ratings, and planned mitigations"
      />

      <div className="space-y-4">
        {RISKS.map((risk, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs text-slate-400 flex-shrink-0 pt-0.5 font-semibold">{risk.id}</span>
                <h4 className="text-sm font-semibold text-slate-900">{risk.risk}</h4>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <PriBadge label={risk.rating} />
              </div>
            </div>
            <div className="flex gap-3 mb-3">
              <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 flex-1">
                <p className="text-xs text-slate-500 font-medium mb-0.5">Probability</p>
                <p className="text-xs font-semibold text-slate-800">{risk.probability}</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 flex-1">
                <p className="text-xs text-slate-500 font-medium mb-0.5">Impact</p>
                <p className="text-xs font-semibold text-slate-800">{risk.impact}</p>
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2.5">
              <p className="text-xs font-semibold text-emerald-700 mb-1">Mitigation</p>
              <p className="text-xs text-slate-700 leading-relaxed">{risk.mitigation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
