import { View, Text, StyleSheet } from "react-native";
import { Colors, Spacing, FontSize, Layout } from "../constants";

type StatCardProps = {
  label: string;
  value: string | number;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Layout.cardRadius,
    alignItems: "center",
  },
  value: {
    fontSize: FontSize.xl,
    fontWeight: "700",
    color: Colors.primary,
  },
  label: {
    marginTop: Spacing.xs,
    color: Colors.textSecondary,
  },
});
