import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { BarCodeScanner } from "expo-barcode-scanner";
import { theme } from "../theme";

export function IsbnScannerModal({ visible, onClose, onIsbnFound }) {
  const [permission, requestPermission] = BarCodeScanner.usePermissions();
  const [scanned, setScanned] = useState(false);

  const handleScan = async ({ data }) => {
    if (scanned) {
      return;
    }

    setScanned(true);
    await onIsbnFound(data);
    onClose();
    setScanned(false);
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <Text style={styles.title}>ISBN Scanner</Text>
        {!permission ? (
          <View style={styles.center}>
            <ActivityIndicator color="#fff8f1" />
          </View>
        ) : permission.granted ? (
          <BarCodeScanner
            style={styles.scanner}
            onBarCodeScanned={handleScan}
            barCodeTypes={[
              BarCodeScanner.Constants.BarCodeType.ean13,
              BarCodeScanner.Constants.BarCodeType.ean8,
              BarCodeScanner.Constants.BarCodeType.upc_a,
            ]}
          />
        ) : (
          <View style={styles.center}>
            <Text style={styles.permissionText}>
              Camera access is required to scan ISBN barcodes.
            </Text>
            <Pressable style={styles.primaryButton} onPress={requestPermission}>
              <Text style={styles.primaryLabel}>Grant Access</Text>
            </Pressable>
          </View>
        )}

        <Pressable style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeLabel}>Close Scanner</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.ink,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  title: {
    marginTop: 24,
    color: "#fff8f1",
    fontSize: 28,
    fontFamily: theme.typography.title,
  },
  scanner: {
    flex: 1,
    borderRadius: theme.radius.lg,
    overflow: "hidden",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  permissionText: {
    color: "#fff8f1",
    textAlign: "center",
    lineHeight: 22,
  },
  primaryButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  primaryLabel: {
    color: "#fff8f1",
    fontWeight: "600",
  },
  closeButton: {
    minHeight: 48,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 248, 241, 0.08)",
  },
  closeLabel: {
    color: "#fff8f1",
    fontWeight: "600",
  },
});
