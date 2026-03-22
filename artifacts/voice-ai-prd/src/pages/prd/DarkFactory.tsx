import { DARK_FACTORY } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

export function DarkFactory() {
  return (
    <div>
      <SectionHeader
        id="dark-factory"
        title="Software Dark Factory Model"
        subtitle="How this product is built, deployed, and evolved with minimal human intervention"
      />

      <div className="bg-slate-900 text-white rounded-xl p-6 mb-8">
        <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-semibold">Concept</p>
        <p className="text-slate-200 text-sm leading-relaxed">{DARK_FACTORY.concept}</p>
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">Core Principles</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {DARK_FACTORY.principles.map((principle, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-200 transition-colors group">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-slate-100 group-hover:bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                <span className="text-blue-600 font-bold text-sm">{i + 1}</span>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-1.5">{principle.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{principle.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">Dark Factory Pipeline Stages</h3>
      <div className="relative">
        <div className="space-y-0">
          {DARK_FACTORY.pipeline.map((stage, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 z-10">
                  {i + 1}
                </div>
                {i < DARK_FACTORY.pipeline.length - 1 && (
                  <div className="w-0.5 bg-blue-200 flex-1 my-1" />
                )}
              </div>
              <div className="pb-4 flex-1">
                <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-200 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h4 className="text-sm font-semibold text-slate-900">{stage.stage}</h4>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200 flex-shrink-0">{stage.tool}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-emerald-50 rounded-lg p-2.5 border border-emerald-100">
                      <p className="text-xs font-semibold text-emerald-700 mb-1">Automated</p>
                      <p className="text-xs text-slate-700">{stage.automation}</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-2.5 border border-amber-100">
                      <p className="text-xs font-semibold text-amber-700 mb-1">Human Touch-point</p>
                      <p className="text-xs text-slate-700">{stage.human}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
