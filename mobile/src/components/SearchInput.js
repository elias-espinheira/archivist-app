import { StyleSheet, TextInput, View } from "react-native";
import { theme } from "../theme";

export function SearchInput({ value, onChangeText, placeholder = "Search by title, author or ISBN" }) {
  return (
    <View style={styles.shell}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: "#fffdf9",
    paddingHorizontal: 14,
  },
  input: {
    minHeight: 48,
    color: theme.colors.text,
  },
});
