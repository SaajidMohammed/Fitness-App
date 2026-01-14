import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";

import { LineChart, BarChart } from "react-native-chart-kit";

import { progressData as initialProgress } from "@/src/data";
import { SectionHeader, StatCard, EmptyState } from "@/src/components";
import { Colors, Layout, Spacing, FontSize } from "@/src/constants";
import {
  getTotalWorkouts,
  getActiveDays,
  getWorkoutStreak,
  saveProgress,
  loadProgress,
  formatDate,
} from "@/src/utils";

const screenWidth =
  Dimensions.get("window").width - Layout.screenPadding * 2;

export default function ProgressScreen() {
  const [progress, setProgress] = useState(initialProgress);

  /* 🔁 Load saved progress */
  useEffect(() => {
    loadProgress().then((stored) => {
      if (stored && Array.isArray(stored)) {
        setProgress(stored);
      }
    });
  }, []);

  /* 💾 Save progress */
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const totalWorkouts = getTotalWorkouts();
  const activeDays = getActiveDays();
  const streak = getWorkoutStreak();

  if (!progress.length) {
    return (
      <View style={styles.container}>
        <EmptyState message="No progress data yet 📊" />
      </View>
    );
  }

  const chartConfig = {
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    color: () => Colors.primary,
    labelColor: () => Colors.textSecondary,
    decimalPlaces: 1,
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 📈 Header / Intro */}
      <View style={styles.header}>
        <Text style={styles.title}>Progress Overview</Text>
        <Text style={styles.subtitle}>
          Track your fitness journey over time. Consistency and patience
          are the keys to long-term results 💪
        </Text>
      </View>

      {/* 📊 Summary Stats */}
      <SectionHeader title="Your Performance" />

      <View style={styles.statsRow}>
        <StatCard label="Total Workouts" value={totalWorkouts} />
        <View style={styles.spacer} />
        <StatCard label="Active Days" value={activeDays} />
      </View>

      <View style={styles.statsRow}>
        <StatCard label="Current Streak" value={`${streak} days`} />
        <View style={styles.spacer} />
        <StatCard
          label="Latest Weight"
          value={`${progress.at(-1)?.weight} kg`}
        />
      </View>

      {/* 📉 Weight Trend */}
      <SectionHeader title="Weight Progress" />
      <Text style={styles.sectionHint}>
        This chart shows how your body weight has changed over time.
      </Text>

      <LineChart
        data={{
          labels: progress.map((d) => formatDate(d.date)),
          datasets: [{ data: progress.map((d) => d.weight) }],
        }}
        width={screenWidth}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />

      {/* 📊 Workout Consistency */}
      <SectionHeader title="Workout Consistency" />
      <Text style={styles.sectionHint}>
        A visual overview of how often you’ve completed workouts.
      </Text>

      <BarChart
        data={{
          labels: progress.map((d) => formatDate(d.date)),
          datasets: [{ data: progress.map((d) => d.workoutsDone) }],
        }}
        width={screenWidth}
        height={220}
        fromZero
        chartConfig={chartConfig}
        style={styles.chart}
        yAxisLabel=""
        yAxisSuffix=""
      />

      {/* 🕒 History */}
      <SectionHeader title="Daily History" />
      <Text style={styles.sectionHint}>
        Review your daily activity and rest days.
      </Text>

      {progress
        .slice()
        .reverse()
        .map((item) => (
          <View key={item.date} style={styles.historyCard}>
            <Text style={styles.date}>{formatDate(item.date)}</Text>
            <Text style={styles.detail}>
              Weight: {item.weight} kg
            </Text>
            <Text style={styles.detail}>
              Workout:{" "}
              {item.workoutsDone ? "Completed ✅" : "Rest Day 💤"}
            </Text>
          </View>
        ))}

      {/* 💡 Motivation */}
      <View style={styles.motivationCard}>
        <Text style={styles.motivationText}>
          “Progress is progress, no matter how small. Stay consistent.”
        </Text>
      </View>
    </ScrollView>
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
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  spacer: {
    width: Spacing.md,
  },
  sectionHint: {
    marginBottom: Spacing.sm,
    color: Colors.textMuted,
    fontSize: FontSize.sm,
  },
  chart: {
    borderRadius: Layout.cardRadius,
    marginBottom: Spacing.lg,
  },
  historyCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
    marginBottom: Spacing.sm,
  },
  date: {
    fontSize: FontSize.md,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
  detail: {
    marginTop: 4,
    color: Colors.textSecondary,
  },
  motivationCard: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
  },
  motivationText: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    textAlign: "center",
    fontStyle: "italic",
  },
});
