import { View, Text, StyleSheet, FlatList } from "react-native";
import { useRouter } from "expo-router";

import { workoutPlans } from "@/src/data";
import { WorkoutCard, SectionHeader } from "@/src/components";
import { Colors, Layout, Spacing, FontSize } from "@/src/constants";

export default function WorkoutsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* 🏋️ Header / Intro */}
      <View style={styles.header}>
        <Text style={styles.title}>Workout Plans</Text>
        <Text style={styles.subtitle}>
          Choose a workout plan based on your training split and fitness
          goals. Stay consistent and track every session 💪
        </Text>
      </View>

      {/* 📋 Workout List */}
      <SectionHeader title="Available Plans" />

      <FlatList
        data={workoutPlans}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <WorkoutCard
            title={item.title}
            duration={`${item.durationMin} mins`}
            calories={item.calories}
            onPress={() => router.push(`/exercise/${item.id}`)}
          />
        )}
      />

      {/* 💡 Tip */}
      <View style={styles.tipCard}>
        <Text style={styles.tipText}>
          💡 Tip: Warm up properly before starting your workout and
          maintain correct form to avoid injuries.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Layout.screenPadding,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  subtitle: {
    marginTop: Spacing.xs,
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  list: {
    paddingBottom: Spacing.lg,
  },
  tipCard: {
    marginTop: Spacing.md,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
  },
  tipText: {
    color: Colors.textSecondary,
    lineHeight: 22,
  },
});
