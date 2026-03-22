import { GLOSSARY } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

export function Appendix() {
  return (
    <div>
      <SectionHeader
        id="appendix"
        title="Appendix & Glossary"
        subtitle="Reference definitions for all terms used in this specification"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {GLOSSARY.map((entry, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors">
            <span className="inline-block font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 mb-2">
              {entry.term}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">{entry.definition}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Document Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          {[
            { label: "Version", value: "1.0.0" },
            { label: "Status", value: "Draft for Review" },
            { label: "Date", value: "March 2026" },
            { label: "Author", value: "Product Management" },
            { label: "Classification", value: "Internal – Confidential" },
            { label: "Next Review", value: "June 2026" },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-slate-500 font-medium mb-0.5">{item.label}</p>
              <p className="text-slate-900 font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
