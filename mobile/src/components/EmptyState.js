import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme";

export function EmptyState({ title, description }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: "center",
    gap: 10,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  title: {
    color: theme.colors.text,
    fontSize: 20,
    fontFamily: theme.typography.title,
  },
  description: {
    color: theme.colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
  },
});
