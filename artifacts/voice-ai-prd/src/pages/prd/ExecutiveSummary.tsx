import { EXECUTIVE_SUMMARY } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

export function ExecutiveSummary() {
  return (
    <div>
      <SectionHeader
        id="executive-summary"
        title="Executive Summary"
        subtitle="High-level overview of the Voice AI Agent product specification"
      />

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-line">
          {EXECUTIVE_SUMMARY.overview}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">K</span>
            Key Capabilities
          </h3>
          <ul className="space-y-2.5">
            {EXECUTIVE_SUMMARY.keyCapabilities.map((cap, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex-shrink-0 w-4 h-4 bg-emerald-100 border border-emerald-300 rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span className="text-sm text-slate-700">{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">T</span>
            Target Outcomes
          </h3>
          <div className="space-y-3">
            {EXECUTIVE_SUMMARY.targetOutcomes.map((outcome, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-lg p-3.5 flex items-center justify-between">
                <span className="text-sm text-slate-700 font-medium">{outcome.metric}</span>
                <span className="text-sm font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {outcome.target}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
