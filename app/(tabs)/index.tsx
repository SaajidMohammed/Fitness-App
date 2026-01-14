import { View, Text, StyleSheet, ScrollView } from "react-native";

import { mockUser } from "@/src/data";
import { SectionHeader, StatCard } from "@/src/components";
import { Colors, Layout, Spacing, FontSize } from "@/src/constants";
import {
  getTotalWorkouts,
  getActiveDays,
  getCurrentWeight,
} from "@/src/utils";

export default function HomeScreen() {
  const totalWorkouts = getTotalWorkouts();
  const activeDays = getActiveDays();
  const currentWeight = getCurrentWeight();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 👋 Welcome Section */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hey 👋</Text>
        <Text style={styles.username}>{mockUser.name}</Text>
        <Text style={styles.subText}>
          Let’s work towards your goal:{" "}
          <Text style={styles.highlight}>{mockUser.goal}</Text>
        </Text>
      </View>

      {/* 📊 Quick Stats */}
      <SectionHeader title="Quick Stats" />
      <View style={styles.statsRow}>
        <StatCard label="Workouts Done" value={totalWorkouts} />
        <View style={styles.spacer} />
        <StatCard label="Active Days" value={activeDays} />
      </View>

      <View style={styles.statsRow}>
        <StatCard label="Current Weight" value={`${currentWeight} kg`} />
        <View style={styles.spacer} />
        <StatCard label="Height" value={`${mockUser.heightCm} cm`} />
      </View>

      {/* 🎯 Goal Section */}
      <SectionHeader title="Your Fitness Goal" />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{mockUser.goal}</Text>
        <Text style={styles.cardText}>
          You are currently at an{" "}
          <Text style={styles.highlight}>{mockUser.level}</Text> level.
          Stay consistent with your workouts and track your progress
          daily to achieve better results.
        </Text>
      </View>

      {/* 🔥 Motivation */}
      <SectionHeader title="Today’s Motivation" />
      <View style={styles.motivationCard}>
        <Text style={styles.motivationText}>
          “Discipline beats motivation. Show up even on low-energy days.”
        </Text>
      </View>

      {/* 💡 Tip */}
      <SectionHeader title="Fitness Tip" />
      <View style={styles.tipCard}>
        <Text style={styles.tipText}>
          💧 Stay hydrated and focus on proper form rather than lifting
          heavier weights. Consistency matters more than intensity.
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
  greeting: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  username: {
    fontSize: FontSize.xxl,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  subText: {
    marginTop: Spacing.xs,
    color: Colors.textSecondary,
  },
  highlight: {
    color: Colors.primary,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  spacer: {
    width: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
  },
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  cardText: {
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  motivationCard: {
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
  },
  motivationText: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
    textAlign: "center",
    fontStyle: "italic",
  },
  tipCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
  },
  tipText: {
    color: Colors.textSecondary,
    lineHeight: 22,
  },
});
