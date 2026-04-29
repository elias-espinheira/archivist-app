import { StyleSheet, Text, View } from "react-native";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SectionCard } from "../components/SectionCard";
import { API_URL, ASSET_URL } from "../services/api";
import { theme } from "../theme";

export function SettingsScreen() {
  return (
    <ArchivistScreen>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Environment references for the current mobile build.</Text>

      <SectionCard style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>REST API</Text>
          <Text style={styles.value}>{API_URL}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Assets</Text>
          <Text style={styles.value}>{ASSET_URL}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Theme</Text>
          <Text style={styles.value}>Classic editorial library</Text>
        </View>
      </SectionCard>
    </ArchivistScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 34,
    color: theme.colors.text,
    fontFamily: theme.typography.title,
  },
  subtitle: {
    color: theme.colors.textMuted,
  },
  card: {
    gap: theme.spacing.md,
  },
  row: {
    gap: 6,
  },
  label: {
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    fontSize: 12,
  },
  value: {
    color: theme.colors.text,
    lineHeight: 22,
  },
});
