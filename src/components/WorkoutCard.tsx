import { Text, StyleSheet, Pressable } from "react-native";
import { Colors, Spacing, FontSize, Layout } from "../constants";

type WorkoutCardProps = {
  title: string;
  duration: string;
  calories: number;
  onPress: () => void;
};

export default function WorkoutCard({
  title,
  duration,
  calories,
  onPress,
}: WorkoutCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>
        {duration} • {calories} kcal
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
  meta: {
    marginTop: Spacing.xs,
    color: Colors.textSecondary,
  },
});
