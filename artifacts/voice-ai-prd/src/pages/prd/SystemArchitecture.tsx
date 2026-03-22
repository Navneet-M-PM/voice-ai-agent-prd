import { SYSTEM_ARCHITECTURE } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { StatusBadge } from "@/components/prd/Badge";

const layerColorMap: Record<string, string> = {
  blue: "border-blue-300 bg-blue-50",
  purple: "border-purple-300 bg-purple-50",
  red: "border-red-300 bg-red-50",
  green: "border-emerald-300 bg-emerald-50",
  orange: "border-orange-300 bg-orange-50",
  cyan: "border-cyan-300 bg-cyan-50",
};

const layerHeaderMap: Record<string, string> = {
  blue: "bg-blue-600",
  purple: "bg-purple-600",
  red: "bg-red-600",
  green: "bg-emerald-600",
  orange: "bg-orange-600",
  cyan: "bg-cyan-600",
};

export function SystemArchitecture() {
  return (
    <div>
      <SectionHeader
        id="system-architecture"
        title="System Architecture"
        subtitle="Layered architecture overview and integration specifications"
      />

      <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">Architecture Layers</h3>
      <div className="space-y-3 mb-10">
        {SYSTEM_ARCHITECTURE.layers.map((layer, i) => (
          <div key={i} className={`rounded-xl border ${layerColorMap[layer.color]} p-4`}>
            <div className="flex items-start gap-4">
              <div className={`${layerHeaderMap[layer.color]} text-white text-xs font-bold px-2.5 py-1 rounded-lg flex-shrink-0`}>
                L{i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h4 className="text-sm font-semibold text-slate-900">{layer.name}</h4>
                </div>
                <p className="text-xs text-slate-600 mb-3">{layer.description}</p>
                <div className="flex flex-wrap gap-2">
                  {layer.components.map((comp, j) => (
                    <span key={j} className="text-xs bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-medium shadow-sm">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">Integration Specifications</h3>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">System</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Protocol</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Latency SLA</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Criticality</th>
            </tr>
          </thead>
          <tbody>
            {SYSTEM_ARCHITECTURE.integrations.map((integ, i) => (
              <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-900 text-xs">{integ.name}</td>
                <td className="px-4 py-3 text-xs text-slate-600 font-mono">{integ.type}</td>
                <td className="px-4 py-3 text-xs text-slate-700 font-semibold text-emerald-700">{integ.latency}</td>
                <td className="px-4 py-3">
                  <StatusBadge
                    label={integ.criticality}
                    variant={integ.criticality === "Critical" ? "danger" : integ.criticality === "High" ? "warning" : "neutral"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
