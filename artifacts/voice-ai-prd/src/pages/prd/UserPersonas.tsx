import { USER_PERSONAS } from "@/data/prd-content";
import { SectionHeader } from "@/components/prd/SectionHeader";

const avatarColors = ["bg-blue-500", "bg-purple-500", "bg-emerald-500", "bg-orange-500"];

export function UserPersonas() {
  return (
    <div>
      <SectionHeader
        id="user-personas"
        title="User Personas"
        subtitle="Key stakeholders and customers whose needs shape the product"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {USER_PERSONAS.map((persona, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-12 h-12 ${avatarColors[i]} text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0`}>
                {persona.name.split(",")[0].charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{persona.name}</h3>
                <p className="text-xs text-slate-500">{persona.role} · Age {persona.age}</p>
                <div className="flex gap-2 mt-1.5">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
                    Tech: {persona.techComfort}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
                    {persona.callFrequency}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                <p className="text-xs font-semibold text-emerald-700 mb-1">Goal</p>
                <p className="text-xs text-slate-700">{persona.goal}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                <p className="text-xs font-semibold text-red-700 mb-1">Frustration</p>
                <p className="text-xs text-slate-700">{persona.frustration}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Key Needs</p>
              <ul className="space-y-1.5">
                {persona.keyNeeds.map((need, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    {need}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
