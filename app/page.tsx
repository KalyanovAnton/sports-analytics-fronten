// app/analytics/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchUserAnalytics, addWorkout, deleteWorkout } from '@/services/api';
import Header from './components/Header';
import WorkoutForm from './components/WorkoutForm';
import ReadinessCard from './components/ReadinessCard';
import WorkoutHistory from './components/WorkoutHistory';

interface AnalyticsData {
  readinessAssessment?: {
    status: string;
    readinessPercentage: number;
    recommendation: string;
  };
  workouts?: Array<{
    id: string;
    date: string;
    durationSeconds: number;
    avgHeartRate: number;
    maxHeartRate: number;
  }>;
}

export default function AnalyticsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isWorkoutsOpen, setIsWorkoutsOpen] = useState<boolean>(true);

  const loadData = async () => {
    try {
      const data = await fetchUserAnalytics();
      setAnalyticsData(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Помилка завантаження');
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.replace('/login');
      return;
    }

    const loadInitialData = async () => {
      try {
        setLoading(true);
        const data = await fetchUserAnalytics();
        setAnalyticsData(data);
        setError(null);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Помилка завантаження');
        }
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [router]);

  if (loading) return <div className="flex justify-center items-center min-h-screen bg-[#090b0e] text-neutral-500 font-mono text-sm">SYNCHRONIZING...</div>;
  if (error) return <div className="flex justify-center items-center min-h-screen bg-[#090b0e] text-red-500 font-mono text-sm">ERROR: {error}</div>;

  const workouts = analyticsData?.workouts || [];

  const handleDeleteWorkout = async (id: string) => {
    if (!confirm('Видалити цю сесію з архіву?')) return;

    try {
      await deleteWorkout(id);
      await loadData(); // Перезавантажуємо аналітику та оновлюємо відсотки готовності
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert('Помилка при видаленні');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0e] text-neutral-100 flex flex-col relative selection:bg-emerald-500 selection:text-black">
      
      <div className="absolute z-0 pointer-events-none overflow-hidden opacity-30">
        <div 
          className="w-full h-full bg-cover bg-center fixed" 
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1920&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090b0e]/80 via-[#090b0e]/95 to-[#090b0e]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 px-6 md:px-16 py-12 max-w-6xl mx-auto w-full space-y-16">
        
          <ReadinessCard readiness={analyticsData?.readinessAssessment} />

          <WorkoutForm onWorkoutAdded={loadData} onAddWorkoutApi={addWorkout} />

          <WorkoutHistory 
            workouts={workouts} 
            isOpen={isWorkoutsOpen} 
            onToggle={() => setIsWorkoutsOpen(!isWorkoutsOpen)} 
            onDeleteWorkout={handleDeleteWorkout}
          />

        </main>
      </div>
    </div>
  );
}