import { progressData } from "../data";

export function getWeightTrend() {
  return progressData.map((entry) => ({
    date: entry.date,
    weight: entry.weight,
  }));
}

export function getWorkoutStreak(): number {
  let streak = 0;

  for (let i = progressData.length - 1; i >= 0; i--) {
    if (progressData[i].workoutsDone > 0) streak++;
    else break;
  }

  return streak;
}

export function addOrUpdateTodayProgress(
  progress: any[],
  weight: number
) {
  const today = new Date().toISOString().split("T")[0];

  const existing = progress.find((p) => p.date === today);

  if (existing) {
    return progress.map((p) =>
      p.date === today ? { ...p, workoutsDone: 1 } : p
    );
  }

  return [
    ...progress,
    {
      date: today,
      weight,
      workoutsDone: 1,
    },
  ];
}

