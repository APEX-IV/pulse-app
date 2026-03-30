import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../constants/colors";
import { t } from "../constants/i18n";
import { useApp } from "../context/AppContext";

type Role = "patient" | "doctor";

export default function AuthScreen() {
  const { language, isDark, setUser } = useApp();
  const c = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("patient");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!phone || !password || (!isLogin && !username)) {
      Alert.alert("Missing fields", "Please fill in all required fields.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setUser({
      id: Date.now().toString(),
      username: isLogin ? phone : username,
      phone,
      role,
    });
    setLoading(false);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.header, { paddingTop: Platform.OS === "web" ? 67 : insets.top + 12, backgroundColor: c.headerBackground }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isLogin ? t(language, "login") : t(language, "signup")}</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
          {!isLogin && (
            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: c.foreground }]}>{t(language, "username")}</Text>
              <TextInput
                style={[styles.input, { backgroundColor: c.muted, color: c.foreground, borderColor: c.border }]}
                placeholder={t(language, "enterUsername")}
                placeholderTextColor={c.mutedForeground}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>
          )}

          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: c.foreground }]}>{t(language, "phoneNumber")}</Text>
            <TextInput
              style={[styles.input, { backgroundColor: c.muted, color: c.foreground, borderColor: c.border }]}
              placeholder={t(language, "enterPhone")}
              placeholderTextColor={c.mutedForeground}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: c.foreground }]}>{t(language, "password")}</Text>
            <TextInput
              style={[styles.input, { backgroundColor: c.muted, color: c.foreground, borderColor: c.border }]}
              placeholder={t(language, "enterPassword")}
              placeholderTextColor={c.mutedForeground}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {!isLogin && (
            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: c.foreground }]}>{t(language, "selectRole")}</Text>
              <View style={styles.roleRow}>
                {(["patient", "doctor"] as Role[]).map((r) => (
                  <TouchableOpacity
                    key={r}
                    style={[
                      styles.roleChip,
                      {
                        backgroundColor: role === r ? "#3765AF" : c.muted,
                        borderColor: role === r ? "#3765AF" : c.border,
                        flex: 1,
                      },
                    ]}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setRole(r);
                    }}
                  >
                    <Feather
                      name={r === "patient" ? "user" : "activity"}
                      size={16}
                      color={role === r ? "#FFFFFF" : c.mutedForeground}
                    />
                    <Text style={[styles.roleText, { color: role === r ? "#FFFFFF" : c.foreground }]}>
                      {t(language, r)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <TouchableOpacity
            style={[styles.submitBtn, { opacity: loading ? 0.7 : 1 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitText}>
              {loading ? "Please wait..." : isLogin ? t(language, "login") : t(language, "signup")}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.switchLink}
          onPress={() => {
            Haptics.selectionAsync();
            setIsLogin(!isLogin);
          }}
        >
          <Text style={[styles.switchText, { color: c.mutedForeground }]}>
            {isLogin ? t(language, "noAccount") : t(language, "haveAccount")}{" "}
            <Text style={{ color: "#3765AF", fontWeight: "700" }}>
              {isLogin ? t(language, "signup") : t(language, "login")}
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipLink} onPress={() => router.back()}>
          <Text style={[styles.skipText, { color: c.mutedForeground }]}>{t(language, "skipForNow")}</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "800" },
  card: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    marginBottom: 16,
  },
  field: { marginBottom: 16 },
  fieldLabel: { fontSize: 14, fontWeight: "600", marginBottom: 8 },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
  },
  roleRow: { flexDirection: "row", gap: 10 },
  roleChip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 12,
  },
  roleText: { fontSize: 14, fontWeight: "600" },
  submitBtn: {
    backgroundColor: "#3765AF",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 6,
  },
  submitText: { color: "#FFFFFF", fontWeight: "700", fontSize: 16 },
  switchLink: { alignItems: "center", marginBottom: 12 },
  switchText: { fontSize: 14 },
  skipLink: { alignItems: "center" },
  skipText: { fontSize: 14 },
});
