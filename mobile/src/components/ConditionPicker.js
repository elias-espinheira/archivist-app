import { StyleSheet, Text, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { BOOK_CONDITIONS } from "../utils/constants";
import { theme } from "../theme";

export function ConditionPicker({ value, onValueChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Condition</Text>
      <View style={styles.pickerShell}>
        <Picker selectedValue={value} onValueChange={onValueChange}>
          {BOOK_CONDITIONS.map((item) => (
            <Picker.Item key={item} label={item} value={item} />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    color: theme.colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  pickerShell: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    overflow: "hidden",
    backgroundColor: "#fffdf9",
  },
});
