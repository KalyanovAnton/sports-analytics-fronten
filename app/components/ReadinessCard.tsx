// components/ReadinessCard.tsx
'use client';

interface ReadinessProps {
  readiness?: {
    status: string;
    readinessPercentage: number;
    recommendation: string;
  };
}

export default function ReadinessCard({ readiness }: ReadinessProps) {
  if (!readiness) return null;

  return (
    <section className="space-y-8 border-b border-neutral-800/80 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white mt-1">Оцінка готовності до Ironman</h2>
        </div>
        <div className="px-3 py-1 bg-neutral-900/90 border border-neutral-800 text-emerald-400 font-mono text-xs tracking-wider uppercase backdrop-blur-md">
          {readiness.status}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4">
        <div className="md:col-span-5 space-y-2">
          <span className="text-xs font-mono text-neutral-500 uppercase">Загальний індекс форми</span>
          <div className="text-7xl md:text-8xl font-extralight tracking-tighter text-white">
            {readiness.readinessPercentage}<span className="text-emerald-500 text-4xl md:text-5xl font-light">%</span>
          </div>
        </div>

        <div className="md:col-span-7 p-8 bg-[#0e1218]/80 backdrop-blur-md border border-neutral-800/60 space-y-3">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Аналіз тренера</span>
          <p className="text-sm md:text-base text-neutral-300 font-light leading-relaxed">
            {readiness.recommendation}
          </p>
        </div>
      </div>
    </section>
  );
}