import { AI_ASSISTED_DEV } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

export function AiDev() {
  return (
    <div>
      <SectionHeader
        id="ai-design"
        title="AI-Assisted Development"
        subtitle="Tools, team structure, and practices that enable the dark factory model"
      />

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
        <p className="text-sm text-slate-700 leading-relaxed">{AI_ASSISTED_DEV.overview}</p>
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">AI Toolchain by Category</h3>
      <div className="space-y-4 mb-8">
        {AI_ASSISTED_DEV.tools.map((toolCat, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">{toolCat.category}</h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {toolCat.tools.map((tool, j) => (
                <span key={j} className="text-xs bg-slate-100 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                  {tool}
                </span>
              ))}
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
              <span className="text-xs font-semibold text-emerald-700">Impact: </span>
              <span className="text-xs text-slate-600">{toolCat.impact}</span>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-base font-semibold text-slate-800 mb-4">Lean Team Structure</h3>
      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white border-b border-slate-200">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-5 py-3">Role</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-5 py-3 w-16">Count</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-5 py-3">Responsibility</th>
            </tr>
          </thead>
          <tbody>
            {AI_ASSISTED_DEV.teamStructure.map((member, i) => (
              <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-white transition-colors">
                <td className="px-5 py-3 font-semibold text-slate-900 text-xs">{member.role}</td>
                <td className="px-5 py-3">
                  <span className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                    {member.count}
                  </span>
                </td>
                <td className="px-5 py-3 text-xs text-slate-600">{member.responsibility}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="bg-blue-50 border-t border-slate-200 px-5 py-3">
          <p className="text-xs text-blue-700 font-medium">
            Total team size: {AI_ASSISTED_DEV.teamStructure.reduce((sum, m) => sum + m.count, 0)} FTE — equivalent output to a traditional 25–30 person team
          </p>
        </div>
      </div>
    </div>
  );
}
