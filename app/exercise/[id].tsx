import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";

import { workoutPlans } from "@/src/data";
import { ExerciseCard, EmptyState, SectionHeader } from "@/src/components";
import { Colors, Layout, Spacing, FontSize } from "@/src/constants";
import {
  getExercisesByIds,
  loadProgress,
  saveProgress,
  addOrUpdateTodayProgress,
} from "@/src/utils";

export default function ExerciseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [progress, setProgress] = useState<any[]>([]);

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  const workout = workoutPlans.find((plan) => plan.id === id);

  if (!workout) {
    return (
      <View style={styles.container}>
        <EmptyState message="Workout not found 🧐" />
      </View>
    );
  }

  const exercises = getExercisesByIds(workout.exerciseIds);

  const handleCompleteWorkout = async () => {
    const lastWeight =
      progress.length > 0 ? progress.at(-1)?.weight : 70;

    const updated = addOrUpdateTodayProgress(progress, lastWeight);

    setProgress(updated);
    await saveProgress(updated);

    router.push("/(tabs)/progress");
  };

  return (
    <>
      <Stack.Screen options={{ title: workout.title }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Workout Overview */}
        <View style={styles.overviewCard}>
          <Text style={styles.title}>{workout.title}</Text>
          <Text style={styles.meta}>
            {workout.durationMin} mins • {workout.calories} kcal
          </Text>
          <Text style={styles.desc}>
            Complete all exercises with proper form. Stay hydrated and
            rest as required between sets.
          </Text>
        </View>

        {/* Exercises */}
        <SectionHeader title="Exercises" />
        {exercises.map((ex, index) => (
          <ExerciseCard
            key={ex.id}
            name={`${index + 1}. ${ex.name}`}
            sets={ex.sets}
            reps={ex.reps}
            rest={ex.rest}
          />
        ))}

        {/* ✅ COMPLETE BUTTON */}
        <Pressable
          style={styles.completeButton}
          onPress={handleCompleteWorkout}
        >
          <Text style={styles.completeText}>
            ✅ Mark Workout as Completed
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Layout.screenPadding,
    paddingBottom: Layout.screenPadding * 2,
  },
  overviewCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  meta: {
    marginTop: 4,
    color: Colors.textSecondary,
  },
  desc: {
    marginTop: Spacing.sm,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  completeButton: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
    alignItems: "center",
  },
  completeText: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "600",
  },
});
