import { NON_FUNCTIONAL_REQUIREMENTS } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { StatusBadge } from "@/components/prd/Badge";

export function NonFunctional() {
  return (
    <div>
      <SectionHeader
        id="non-functional"
        title="Non-Functional Requirements"
        subtitle="Performance, security, compliance, and reliability specifications"
      />

      <div className="space-y-6">
        {NON_FUNCTIONAL_REQUIREMENTS.map((category, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-5 py-3">
              <h3 className="text-sm font-semibold text-slate-800">{category.category}</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {category.items.map((item, j) => (
                <div key={j} className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="font-mono text-xs text-slate-400 flex-shrink-0 pt-0.5">{item.id}</span>
                    <p className="text-xs text-slate-700 leading-relaxed">{item.req}</p>
                  </div>
                  <StatusBadge
                    label={item.target}
                    variant="success"
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
