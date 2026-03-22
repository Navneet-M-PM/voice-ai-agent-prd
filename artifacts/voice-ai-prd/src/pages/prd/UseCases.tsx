import { USE_CASES } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { PriBadge, StatusBadge } from "@/components/prd/Badge";

export function UseCases() {
  return (
    <div>
      <SectionHeader
        id="scope"
        title="Scope & Use Cases"
        subtitle="Detailed breakdown of supported banking scenarios for Phase 1"
      />

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">ID</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Use Case</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Priority</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Resolution</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">SLA</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Volume</th>
            </tr>
          </thead>
          <tbody>
            {USE_CASES.map((uc, i) => (
              <tr key={uc.id} className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}>
                <td className="px-4 py-3 font-mono text-xs text-slate-500 font-semibold">{uc.id}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900">{uc.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5 max-w-xs truncate">{uc.description}</div>
                </td>
                <td className="px-4 py-3"><PriBadge label={uc.priority} /></td>
                <td className="px-4 py-3">
                  <StatusBadge
                    label={uc.resolution.includes("Autonomous") ? "Autonomous" : "Escalation"}
                    variant={uc.resolution.includes("Autonomous") ? "success" : "warning"}
                  />
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{uc.sla}</td>
                <td className="px-4 py-3">
                  <PriBadge label={uc.frequency} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4">
        <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-3">Sample Customer Triggers</h3>
        <div className="space-y-2">
          {USE_CASES.slice(0, 4).map((uc) => (
            <div key={uc.id} className="flex items-start gap-3">
              <span className="text-xs font-mono text-slate-400 flex-shrink-0 pt-0.5">{uc.id}</span>
              <span className="text-xs text-slate-600 italic">"{uc.trigger}"</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
