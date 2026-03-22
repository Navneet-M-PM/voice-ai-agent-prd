import { DATA_PRIVACY } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { StatusBadge, PriBadge } from "@/components/prd/Badge";

export function DataPrivacy() {
  return (
    <div>
      <SectionHeader
        id="data-privacy"
        title="Data, Privacy & Compliance"
        subtitle="How customer data is classified, stored, and protected"
      />

      <h3 className="text-base font-semibold text-slate-800 mb-4">Data Classification & Handling</h3>
      <div className="overflow-x-auto rounded-xl border border-slate-200 mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Data Type</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Classification</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Storage</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Retention</th>
            </tr>
          </thead>
          <tbody>
            {DATA_PRIVACY.dataTypes.map((dt, i) => (
              <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-900 text-xs">{dt.type}</td>
                <td className="px-4 py-3">
                  <PriBadge label={dt.classification.includes("Highly") ? "Critical" : dt.classification.includes("Sensitive") ? "High" : "Medium"} />
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">{dt.storage}</td>
                <td className="px-4 py-3 text-xs text-slate-600">{dt.retention}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">Compliance Framework Coverage</h3>
      <div className="space-y-3">
        {DATA_PRIVACY.complianceFramework.map((cf, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h4 className="text-sm font-bold text-slate-900">{cf.framework}</h4>
              <StatusBadge label="Covered" variant="success" />
            </div>
            <p className="text-xs text-slate-500 mb-3"><span className="font-medium text-slate-700">Scope:</span> {cf.scope}</p>
            <div className="bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
              <span className="text-xs font-medium text-slate-600">Controls: </span>
              <span className="text-xs text-slate-600">{cf.controls}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
