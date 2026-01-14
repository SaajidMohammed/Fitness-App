import { Text, StyleSheet } from "react-native";
import { Colors, Spacing, FontSize } from "../constants";

type SectionHeaderProps = {
  title: string;
};

export default function SectionHeader({ title }: SectionHeaderProps) {
  return <Text style={styles.text}>{title}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: FontSize.xl,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginVertical: Spacing.md,
  },
});
