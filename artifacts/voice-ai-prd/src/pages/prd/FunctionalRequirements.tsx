import { FUNCTIONAL_REQUIREMENTS } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { PriBadge } from "@/components/prd/Badge";

export function FunctionalRequirements() {
  return (
    <div>
      <SectionHeader
        id="functional-requirements"
        title="Functional Requirements"
        subtitle="What the system must do — organized by capability area"
      />

      <div className="space-y-6">
        {FUNCTIONAL_REQUIREMENTS.map((category, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-5 py-3">
              <h3 className="text-sm font-semibold text-slate-800">{category.category}</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-2.5 w-24">ID</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-2.5">Requirement</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-2.5 w-24">Priority</th>
                </tr>
              </thead>
              <tbody>
                {category.items.map((item, j) => (
                  <tr key={j} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-slate-400 font-semibold align-top">{item.id}</td>
                    <td className="px-5 py-3 text-xs text-slate-700 leading-relaxed">{item.req}</td>
                    <td className="px-5 py-3 align-top"><PriBadge label={item.priority} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
