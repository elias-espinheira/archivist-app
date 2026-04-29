import { Pressable, StyleSheet, Text } from "react-native";
import { theme } from "../theme";

export function ActionButton({
  title,
  onPress,
  variant = "primary",
  disabled,
  compact = false,
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        compact && styles.compact,
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant !== "primary" && styles.secondaryLabel,
          disabled && styles.disabledLabel,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  compact: {
    minHeight: 42,
  },
  secondary: {
    backgroundColor: theme.colors.surfaceMuted,
    borderColor: theme.colors.border,
  },
  ghost: {
    backgroundColor: "transparent",
    borderColor: theme.colors.border,
  },
  label: {
    color: "#fff8f1",
    fontWeight: "600",
  },
  secondaryLabel: {
    color: theme.colors.text,
  },
  disabled: {
    opacity: 0.55,
  },
  disabledLabel: {
    color: theme.colors.textMuted,
  },
  pressed: {
    transform: [{ scale: 0.99 }],
  },
});
