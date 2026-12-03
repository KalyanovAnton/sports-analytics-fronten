// components/WorkoutHistory.tsx
'use client';

interface Workout {
  id: string;
  date: string;
  durationSeconds: number;
  avgHeartRate: number;
  maxHeartRate: number;
}

interface WorkoutHistoryProps {
  workouts: Workout[];
  isOpen: boolean;
  onToggle: () => void;
  onDeleteWorkout: (id: string) => Promise<void>; // Додали пропс для видалення
}

function getDaysBetween(dateStr1: string, dateStr2: string): number {
  const d1 = new Date(dateStr1);
  const d2 = new Date(dateStr2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays - 1;
}

export default function WorkoutHistory({ workouts, isOpen, onToggle, onDeleteWorkout }: WorkoutHistoryProps) {
  const sortedWorkouts = [...workouts].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <section className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <div className="space-y-1">
          <h2 className="text-2xl font-light tracking-tight text-white">Історія сесій ({workouts.length})</h2>
        </div>
        
        <button
          onClick={onToggle}
          className="text-xs font-mono text-neutral-400 hover:text-emerald-400 transition-colors uppercase tracking-wider bg-neutral-900/80 px-4 py-2 rounded-lg border border-neutral-800"
        >
          {isOpen ? 'Згорнути' : 'Розгорнути'}
        </button>
      </div>

      {isOpen && (
        <div className="bg-[#0e1218]/85 backdrop-blur-xl border border-neutral-800/80 rounded-3xl p-6 shadow-2xl">
          {sortedWorkouts.length === 0 ? (
            <p className="text-neutral-500 font-mono text-sm py-4 text-center">Архів сесій порожній.</p>
          ) : (
            <div className="space-y-3">
              {sortedWorkouts.map((w, index) => {
                let restDays = 0;
                if (index > 0) {
                  restDays = getDaysBetween(sortedWorkouts[index - 1].date, w.date);
                }

                return (
                  <div key={w.id} className="space-y-3">
                    {restDays > 0 && (
                      <div className="flex items-center space-x-4 py-1 px-4">
                        <div className="h-[1px] bg-neutral-800 flex-1" />
                        <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
                           Відпочинок: {restDays} {restDays === 1 ? 'день' : restDays < 5 ? 'дні' : 'днів'}
                        </span>
                        <div className="h-[1px] bg-neutral-800 flex-1" />
                      </div>
                    )}

                    {/* Картка тренування з кнопкою видалення */}
                    <div className="py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group hover:bg-neutral-900/50 px-4 transition-colors rounded-xl border border-transparent hover:border-neutral-800">
                      <div className="font-mono text-sm text-neutral-300">
                        {w.date}
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm font-mono text-neutral-400">
                        <span> {Math.round(w.durationSeconds / 60)} хв</span>
                        <span className="text-emerald-400"> {w.avgHeartRate} / {w.maxHeartRate} HR</span>
                        

                        <button
                          onClick={() => onDeleteWorkout(w.id)}
                          className="text-neutral-600 hover:text-red-400 transition-colors px-2 py-1 text-xs uppercase tracking-wider"
                          title="Видалити сесію"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}