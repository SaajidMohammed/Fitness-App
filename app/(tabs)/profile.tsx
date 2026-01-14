import { View, Text, StyleSheet, ScrollView } from "react-native";

import { mockUser } from "@/src/data";
import { SectionHeader, StatCard } from "@/src/components";
import { Colors, Layout, Spacing, FontSize } from "@/src/constants";

export default function ProfileScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 👤 Profile Header */}
      <View style={styles.header}>
        <Text style={styles.name}>{mockUser.name}</Text>
        <Text style={styles.subtitle}>
          {mockUser.level} • Goal: {mockUser.goal}
        </Text>
        <Text style={styles.joined}>
          Member since {mockUser.joinedOn}
        </Text>
      </View>

      {/* 📊 Body Stats */}
      <SectionHeader title="Body Statistics" />

      <View style={styles.statsRow}>
        <StatCard label="Age" value={mockUser.age} />
        <View style={styles.spacer} />
        <StatCard label="Height" value={`${mockUser.heightCm} cm`} />
      </View>

      <View style={styles.statsRow}>
        <StatCard label="Weight" value={`${mockUser.weightKg} kg`} />
        <View style={styles.spacer} />
        <StatCard label="Fitness Level" value={mockUser.level} />
      </View>

      {/* 🎯 Fitness Goal */}
      <SectionHeader title="Your Fitness Goal" />
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>{mockUser.goal}</Text>
        <Text style={styles.goalText}>
          Staying consistent with your workouts and tracking your
          progress regularly will help you achieve this goal faster.
          Focus on proper form, recovery, and nutrition along the way.
        </Text>
      </View>

      {/* 💡 Motivation */}
      <SectionHeader title="Motivation" />
      <View style={styles.motivationCard}>
        <Text style={styles.motivationText}>
          “Take care of your body. It’s the only place you have to live.”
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
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  name: {
    fontSize: FontSize.xxl,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  subtitle: {
    marginTop: Spacing.xs,
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  joined: {
    marginTop: 4,
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  spacer: {
    width: Spacing.md,
  },
  goalCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
  },
  goalTitle: {
    fontSize: FontSize.lg,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  goalText: {
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  motivationCard: {
    marginTop: Spacing.sm,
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
});
