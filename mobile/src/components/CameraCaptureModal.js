import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { theme } from "../theme";

export function CameraCaptureModal({ visible, onClose, onCapture }) {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [capturing, setCapturing] = useState(false);

  const handleCapture = async () => {
    if (!cameraRef.current) {
      return;
    }

    setCapturing(true);

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.85,
      });
      await onCapture(photo.uri);
      onClose();
    } finally {
      setCapturing(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <Text style={styles.title}>Cover Camera</Text>

        {!permission?.granted ? (
          <View style={styles.permissionState}>
            <Text style={styles.permissionText}>
              Camera access is required to photograph book covers.
            </Text>
            <Pressable style={styles.permissionButton} onPress={requestPermission}>
              <Text style={styles.permissionLabel}>Grant Access</Text>
            </Pressable>
          </View>
        ) : (
          <CameraView ref={cameraRef} style={styles.camera} facing="back" />
        )}

        <View style={styles.footer}>
          <Pressable style={styles.secondaryButton} onPress={onClose}>
            <Text style={styles.secondaryLabel}>Close</Text>
          </Pressable>

          <Pressable
            style={styles.primaryButton}
            onPress={handleCapture}
            disabled={!permission?.granted || capturing}
          >
            {capturing ? (
              <ActivityIndicator color="#fffdf9" />
            ) : (
              <Text style={styles.primaryLabel}>Capture</Text>
            )}
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.ink,
    padding: theme.spacing.lg,
    justifyContent: "space-between",
  },
  title: {
    color: "#fff8f1",
    fontSize: 28,
    fontFamily: theme.typography.title,
    marginTop: 24,
  },
  camera: {
    flex: 1,
    borderRadius: theme.radius.lg,
    overflow: "hidden",
    marginVertical: theme.spacing.lg,
  },
  permissionState: {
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
  permissionButton: {
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  permissionLabel: {
    color: "#fff8f1",
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 248, 241, 0.08)",
  },
  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  secondaryLabel: {
    color: "#fff8f1",
    fontWeight: "600",
  },
  primaryLabel: {
    color: "#fff8f1",
    fontWeight: "600",
  },
});
