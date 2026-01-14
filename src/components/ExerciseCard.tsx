import { View, Text, StyleSheet } from "react-native";
import { Colors, Spacing, FontSize, Layout } from "../constants";

type ExerciseCardProps = {
  name: string;
  sets: number | string;
  reps: number | string;
  rest: string;
};

export default function ExerciseCard({
  name,
  sets,
  reps,
  rest,
}: ExerciseCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.details}>
        {sets} sets • {reps} reps • Rest {rest}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
    marginBottom: Spacing.sm,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: "500",
    color: Colors.textPrimary,
  },
  details: {
    marginTop: Spacing.xs,
    color: Colors.textSecondary,
  },
});
