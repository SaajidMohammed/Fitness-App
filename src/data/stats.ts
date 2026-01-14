import { progressData } from "./progress";

export const totalWorkouts = progressData.reduce(
  (sum, day) => sum + day.workoutsDone,
  0
);

export const activeDays = progressData.filter(
  (day) => day.workoutsDone > 0
).length;

export const currentWeight =
  progressData[progressData.length - 1]?.weight;
