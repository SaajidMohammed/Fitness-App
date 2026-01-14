import { View, Text, StyleSheet } from "react-native";
import { Colors, Spacing, FontSize } from "../constants";

type EmptyStateProps = {
  message: string;
};

export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    alignItems: "center",
  },
  text: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
  },
});
