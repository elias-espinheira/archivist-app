import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme";

export function StatTile({ label, value }) {
  return (
    <View style={styles.tile}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minHeight: 108,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    justifyContent: "space-between",
  },
  value: {
    fontSize: 28,
    color: theme.colors.primary,
    fontFamily: theme.typography.title,
  },
  label: {
    color: theme.colors.textMuted,
    fontSize: 13,
  },
});
