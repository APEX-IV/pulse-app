import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../constants/colors";
import { t } from "../constants/i18n";
import { useApp } from "../context/AppContext";

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  upcoming: { bg: "#EFF6FF", text: "#3765AF" },
  completed: { bg: "#ECFDF5", text: "#10B981" },
  cancelled: { bg: "#FEF2F2", text: "#EF4444" },
};

export default function AppointmentsScreen() {
  const { language, isDark, appointments, cancelAppointment } = useApp();
  const c = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { paddingTop: Platform.OS === "web" ? 67 : insets.top + 12, backgroundColor: c.headerBackground }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t(language, "myAppointments")}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ padding: 20, paddingBottom: Platform.OS === "web" ? 34 + 20 : insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {appointments.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="calendar" size={48} color={c.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: c.foreground }]}>{t(language, "noAppointments")}</Text>
            <Text style={[styles.emptyText, { color: c.mutedForeground }]}>
              Book an appointment with a specialist to get started
            </Text>
            <TouchableOpacity style={styles.exploreBtn} onPress={() => router.push("/(tabs)/explore")}>
              <Text style={styles.exploreBtnText}>Find Specialists</Text>
            </TouchableOpacity>
          </View>
        ) : (
          appointments.map((appt) => {
            const sc = STATUS_COLORS[appt.status] ?? STATUS_COLORS.upcoming;
            return (
              <View key={appt.id} style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
                <View style={styles.cardTop}>
                  <View style={[styles.iconBox, { backgroundColor: "#EFF6FF" }]}>
                    <Feather name="user" size={20} color="#3765AF" />
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={[styles.doctorName, { color: c.foreground }]}>{appt.doctorName}</Text>
                    <Text style={[styles.specialty, { color: c.mutedForeground }]}>{appt.specialty}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: sc.bg }]}>
                    <Text style={[styles.statusText, { color: sc.text }]}>
                      {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                    </Text>
                  </View>
                </View>
                <View style={[styles.cardDivider, { backgroundColor: c.border }]} />
                <View style={styles.cardMeta}>
                  <View style={styles.metaItem}>
                    <Feather name="calendar" size={13} color={c.mutedForeground} />
                    <Text style={[styles.metaText, { color: c.mutedForeground }]}>{appt.date}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Feather name="clock" size={13} color={c.mutedForeground} />
                    <Text style={[styles.metaText, { color: c.mutedForeground }]}>{appt.time}</Text>
                  </View>
                </View>
                {appt.status === "upcoming" && (
                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={[styles.cancelBtn, { borderColor: "#EF4444" }]}
                      onPress={() => cancelAppointment(appt.id)}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.joinBtn}>
                      <Feather name="video" size={14} color="#FFFFFF" />
                      <Text style={styles.joinBtnText}>Join Consultation</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })
        )}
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
  scroll: { flex: 1 },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyTitle: { fontSize: 18, fontWeight: "700" },
  emptyText: { fontSize: 14, textAlign: "center", paddingHorizontal: 40 },
  exploreBtn: {
    backgroundColor: "#3765AF",
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 8,
  },
  exploreBtnText: { color: "#FFFFFF", fontWeight: "700" },
  card: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cardInfo: { flex: 1 },
  doctorName: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  specialty: { fontSize: 13 },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: { fontSize: 12, fontWeight: "700" },
  cardDivider: { height: 1, marginVertical: 12 },
  cardMeta: { flexDirection: "row", gap: 16 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 5 },
  metaText: { fontSize: 13 },
  actions: { flexDirection: "row", gap: 10, marginTop: 12 },
  cancelBtn: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  cancelBtnText: { color: "#EF4444", fontWeight: "600", fontSize: 13 },
  joinBtn: {
    flex: 2,
    backgroundColor: "#3765AF",
    borderRadius: 10,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  joinBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },
});
