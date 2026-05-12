import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "../theme";

export function ArchivistScreen({
  children,
  scroll = true,
  contentContainerStyle,
  style,
}) {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[
        styles.safeArea,
        { paddingTop: Math.max(insets.top, 10) },
        style,
      ]}
    >
      {scroll ? (
        <ScrollView
          style={styles.wrapper}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: theme.spacing.xl + insets.bottom + 88 },
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View
          style={[
            styles.wrapper,
            styles.content,
            { paddingBottom: theme.spacing.xl + insets.bottom + 88 },
            contentContainerStyle,
          ]}
        >
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  wrapper: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
});
