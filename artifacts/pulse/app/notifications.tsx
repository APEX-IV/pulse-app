import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../constants/colors";
import { useApp } from "../context/AppContext";

const NOTIFICATIONS = [
  { id: "1", title: "Appointment Reminder", body: "You have an appointment with Dr. Tigist Haile tomorrow at 10:00 AM.", time: "2h ago", icon: "calendar", color: "#3765AF" },
  { id: "2", title: "New Specialist Available", body: "Dr. Hana Alemu (Mental Health) is now accepting appointments.", time: "5h ago", icon: "user-plus", color: "#8B5CF6" },
  { id: "3", title: "Health Tip", body: "Stay hydrated! Drinking 8 glasses of water daily improves overall health.", time: "1d ago", icon: "heart", color: "#EC4899" },
  { id: "4", title: "PULSE Update", body: "New features available: EDD calculator and multi-language support.", time: "2d ago", icon: "zap", color: "#F59E0B" },
];

export default function NotificationsScreen() {
  const { isDark } = useApp();
  const c = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { paddingTop: Platform.OS === "web" ? 67 : insets.top + 12, backgroundColor: c.headerBackground }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {NOTIFICATIONS.map((n) => (
          <View key={n.id} style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            <View style={[styles.iconBox, { backgroundColor: `${n.color}18` }]}>
              <Feather name={n.icon as any} size={18} color={n.color} />
            </View>
            <View style={styles.info}>
              <Text style={[styles.title, { color: c.foreground }]}>{n.title}</Text>
              <Text style={[styles.body, { color: c.mutedForeground }]}>{n.body}</Text>
              <Text style={[styles.time, { color: c.mutedForeground }]}>{n.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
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
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1 },
  title: { fontSize: 14, fontWeight: "700", marginBottom: 3 },
  body: { fontSize: 13, lineHeight: 19, marginBottom: 5 },
  time: { fontSize: 11 },
});
