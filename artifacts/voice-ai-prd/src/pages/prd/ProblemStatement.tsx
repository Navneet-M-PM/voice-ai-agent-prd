import { PROBLEM_STATEMENT } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";
import { PriBadge } from "@/components/prd/Badge";

export function ProblemStatement() {
  return (
    <div>
      <SectionHeader
        id="problem-statement"
        title="Problem Statement"
        subtitle="The challenges this product is designed to solve"
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
        <h3 className="text-sm font-semibold text-amber-800 uppercase tracking-wide mb-2">Context</h3>
        <p className="text-slate-700 text-sm leading-relaxed">{PROBLEM_STATEMENT.context}</p>
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">Core Pain Points</h3>
      <div className="grid grid-cols-1 gap-4 mb-8">
        {PROBLEM_STATEMENT.painPoints.map((pain, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h4 className="text-sm font-semibold text-slate-900">{pain.title}</h4>
              <PriBadge label={pain.severity} />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{pain.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">Opportunity Statement</h3>
        <p className="text-sm leading-relaxed text-blue-50">{PROBLEM_STATEMENT.opportunityStatement}</p>
      </div>
    </div>
  );
}
