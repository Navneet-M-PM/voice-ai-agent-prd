interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, title, subtitle }: SectionHeaderProps) {
  return (
    <div id={id} className="mb-8 scroll-mt-6">
      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h2>
      {subtitle && <p className="mt-1.5 text-slate-500 text-sm">{subtitle}</p>}
      <div className="mt-3 h-0.5 bg-gradient-to-r from-blue-500 to-transparent" />
    </div>
  );
}
