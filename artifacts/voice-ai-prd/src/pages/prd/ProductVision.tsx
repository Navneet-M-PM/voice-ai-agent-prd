import { PRODUCT_VISION } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

export function ProductVision() {
  return (
    <div>
      <SectionHeader
        id="product-vision"
        title="Product Vision & Goals"
        subtitle="Where we're heading and why"
      />

      <div className="bg-slate-900 rounded-xl p-6 mb-8 text-center">
        <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-semibold">Product Vision</p>
        <blockquote className="text-white text-lg font-medium leading-relaxed italic">
          {PRODUCT_VISION.vision}
        </blockquote>
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">Strategic Goals</h3>
      <div className="grid grid-cols-1 gap-4 mb-8">
        {PRODUCT_VISION.strategicGoals.map((goal, i) => (
          <div key={i} className="flex gap-4 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">
              {i + 1}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1">{goal.goal}</h4>
              <p className="text-sm text-slate-600">{goal.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-red-50 border border-red-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-red-800 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Out of Scope (v1.0)
        </h3>
        <ul className="space-y-1.5">
          {PRODUCT_VISION.outOfScope.map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-red-700">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
