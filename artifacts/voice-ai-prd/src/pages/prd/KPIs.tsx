import { KPIS } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

export function KPIs() {
  return (
    <div>
      <SectionHeader
        id="kpis"
        title="KPIs & Success Metrics"
        subtitle="How we define and measure success across resolution, experience, and operations"
      />

      <div className="space-y-6">
        {KPIS.map((category, i) => (
          <div key={i}>
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">{category.category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {category.metrics.map((metric, j) => (
                <div key={j} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h4 className="text-sm font-semibold text-slate-900 leading-tight">{metric.name}</h4>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 text-center">
                      <p className="text-xs text-blue-600 font-medium mb-0.5">Target</p>
                      <p className="text-sm font-bold text-blue-800">{metric.target}</p>
                    </div>
                    <div className="flex-1 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-center">
                      <p className="text-xs text-slate-500 font-medium mb-0.5">Baseline</p>
                      <p className="text-sm font-semibold text-slate-700">{metric.baseline}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2.5">{metric.measurement}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
