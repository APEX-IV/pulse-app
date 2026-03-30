import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AmbulanceButton from "../../components/AmbulanceButton";
import colors from "../../constants/colors";
import { CLINICS, HOSPITALS, PHARMACIES } from "../../constants/doctors";
import { t } from "../../constants/i18n";
import { useApp } from "../../context/AppContext";

type Tab = "hospitals" | "clinics" | "pharmacies";

export default function ProvidersScreen() {
  const { language, isDark } = useApp();
  const insets = useSafeAreaInsets();
  const c = isDark ? colors.dark : colors.light;
  const [activeTab, setActiveTab] = useState<Tab>("hospitals");
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const tabs: { key: Tab; icon: string; label: string }[] = [
    { key: "hospitals", icon: "activity", label: t(language, "hospitals") },
    { key: "clinics", icon: "home", label: t(language, "clinics") },
    { key: "pharmacies", icon: "package", label: t(language, "pharmacies") },
  ];

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: c.headerBackground }]}>
        <Text style={styles.headerTitle}>{t(language, "healthcareProviders")}</Text>
        <View style={styles.tabRow}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tabChip,
                {
                  backgroundColor:
                    activeTab === tab.key ? "#3765AF" : "rgba(255,255,255,0.15)",
                },
              ]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Feather
                name={tab.icon as any}
                size={14}
                color={activeTab === tab.key ? "#FFFFFF" : "rgba(255,255,255,0.7)"}
              />
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color:
                      activeTab === tab.key ? "#FFFFFF" : "rgba(255,255,255,0.7)",
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: Platform.OS === "web" ? 34 + 84 + 16 : insets.bottom + 84 + 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "hospitals" &&
          HOSPITALS.map((h) => (
            <View key={h.id} style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
              <View style={[styles.iconBox, { backgroundColor: "#EFF6FF" }]}>
                <Feather name="activity" size={22} color="#3765AF" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardTitle, { color: c.foreground }]}>{h.name}</Text>
                <Text style={[styles.cardSub, { color: c.mutedForeground }]}>{h.location}</Text>
                <View style={styles.cardMeta}>
                  <Feather name="users" size={12} color={c.mutedForeground} />
                  <Text style={[styles.metaText, { color: c.mutedForeground }]}>
                    {h.beds} beds
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.dirBtn}>
                <Feather name="navigation" size={16} color="#3765AF" />
              </TouchableOpacity>
            </View>
          ))}

        {activeTab === "clinics" &&
          CLINICS.map((cl) => (
            <View key={cl.id} style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
              <View style={[styles.iconBox, { backgroundColor: "#F0FDF4" }]}>
                <Feather name="home" size={22} color="#10B981" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardTitle, { color: c.foreground }]}>{cl.name}</Text>
                <Text style={[styles.cardSub, { color: c.mutedForeground }]}>{cl.location}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.tagRow}>
                    {cl.specialties.map((s) => (
                      <View key={s} style={styles.tag}>
                        <Text style={styles.tagText}>{s}</Text>
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </View>
              <TouchableOpacity style={styles.dirBtn}>
                <Feather name="navigation" size={16} color="#10B981" />
              </TouchableOpacity>
            </View>
          ))}

        {activeTab === "pharmacies" &&
          PHARMACIES.map((ph) => (
            <View key={ph.id} style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
              <View style={[styles.iconBox, { backgroundColor: "#FFF7ED" }]}>
                <Feather name="package" size={22} color="#F97316" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardTitle, { color: c.foreground }]}>{ph.name}</Text>
                <Text style={[styles.cardSub, { color: c.mutedForeground }]}>{ph.location}</Text>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: ph.open24h ? "#ECFDF5" : "#F1F5F9" },
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      { color: ph.open24h ? "#10B981" : "#64748B" },
                    ]}
                  >
                    {ph.open24h ? "Open 24h" : "Normal hours"}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.dirBtn}>
                <Feather name="navigation" size={16} color="#F97316" />
              </TouchableOpacity>
            </View>
          ))}
      </ScrollView>

      <AmbulanceButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 14,
  },
  tabRow: {
    flexDirection: "row",
    gap: 8,
  },
  tabChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  scroll: { flex: 1 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  cardSub: { fontSize: 12, marginBottom: 4 },
  cardMeta: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 12 },
  tagRow: { flexDirection: "row", gap: 6, marginTop: 4 },
  tag: {
    backgroundColor: "#EFF6FF",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: { fontSize: 11, color: "#3765AF", fontWeight: "600" },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
  },
  badgeText: { fontSize: 11, fontWeight: "600" },
  dirBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
  },
});
