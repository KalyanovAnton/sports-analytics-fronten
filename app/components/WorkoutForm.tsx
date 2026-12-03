// components/WorkoutForm.tsx
'use client';

import { useState } from 'react';

interface WorkoutFormProps {
  onWorkoutAdded: () => Promise<void>;
  onAddWorkoutApi: (data: { date: string; durationSeconds: number; avgHeartRate: number; maxHeartRate: number }) => Promise<void>;
}

export default function WorkoutForm({ onWorkoutAdded, onAddWorkoutApi }: WorkoutFormProps) {
  const [date, setDate] = useState<string>('');
  const [durationSeconds, setDurationSeconds] = useState<string>('');
  const [avgHeartRate, setAvgHeartRate] = useState<string>('');
  const [maxHeartRate, setMaxHeartRate] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!date || !durationSeconds || !avgHeartRate || !maxHeartRate) return;

    try {
      setSubmitting(true);
      await onAddWorkoutApi({
        date,
        durationSeconds: Number(durationSeconds),
        avgHeartRate: Number(avgHeartRate),
        maxHeartRate: Number(maxHeartRate),
      });

      setDate('');
      setDurationSeconds('');
      setAvgHeartRate('');
      setMaxHeartRate('');

      await onWorkoutAdded();
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert('Помилка при збереженні');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 border-b border-neutral-800/80 pb-16">
      <div className="space-y-1">
        <h2 className="text-2xl font-light tracking-tight text-white">Внести нове тренування</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
        <div className="space-y-2">
          <label className="block text-xs font-mono text-neutral-400 uppercase">Дата</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-[#0e1218]/90 backdrop-blur-md border border-neutral-800 focus:border-emerald-500 text-white px-4 py-3 text-sm focus:outline-none transition-colors"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-mono text-neutral-400 uppercase">Тривалість (сек)</label>
          <input
            type="number"
            placeholder="3600"
            value={durationSeconds}
            onChange={(e) => setDurationSeconds(e.target.value)}
            className="w-full bg-[#0e1218]/90 backdrop-blur-md border border-neutral-800 focus:border-emerald-500 text-white px-4 py-3 text-sm focus:outline-none transition-colors"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-mono text-neutral-400 uppercase">Середній пульс (Avg)</label>
          <input
            type="number"
            placeholder="145"
            value={avgHeartRate}
            onChange={(e) => setAvgHeartRate(e.target.value)}
            className="w-full bg-[#0e1218]/90 backdrop-blur-md border border-neutral-800 focus:border-emerald-500 text-white px-4 py-3 text-sm focus:outline-none transition-colors"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-mono text-neutral-400 uppercase">Макс. пульс (Max)</label>
          <input
            type="number"
            placeholder="175"
            value={maxHeartRate}
            onChange={(e) => setMaxHeartRate(e.target.value)}
            className="w-full bg-[#0e1218]/90 backdrop-blur-md border border-neutral-800 focus:border-emerald-500 text-white px-4 py-3 text-sm focus:outline-none transition-colors"
            required
          />
        </div>

        <div className="md:col-span-4 flex justify-end pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 bg-white hover:bg-neutral-200 text-black font-medium text-xs font-mono uppercase tracking-widest transition-colors disabled:opacity-50 shadow-lg"
          >
            {submitting ? 'Збереження...' : 'Зберегти сесію +'}
          </button>
        </div>
      </div>
    </form>
  );
}