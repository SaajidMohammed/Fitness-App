import { progressData } from "../data";

export function getTotalWorkouts(): number {
  return progressData.reduce(
    (total, day) => total + day.workoutsDone,
    0
  );
}

export function getActiveDays(): number {
  return progressData.filter((d) => d.workoutsDone > 0).length;
}

export function getCurrentWeight(): number {
  return progressData[progressData.length - 1]?.weight ?? 0;
}
