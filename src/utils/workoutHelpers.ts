import { exercises } from "../data/exercises";

export function getExercisesByIds(ids: string[]) {
  return exercises.filter((exercise) => ids.includes(exercise.id));
}
