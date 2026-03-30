import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../../constants/colors";
import { LANGUAGES, t } from "../../constants/i18n";
import { useApp } from "../../context/AppContext";

export default function YouScreen() {
  const { user, language, setLanguage, isDark, toggleDark, appointments, logout, isLoggedIn } = useApp();
  const c = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const upcoming = appointments.filter((a) => a.status === "upcoming").length;

  const handleEDD = () => router.push("/edd");
  const handleAppointments = () => router.push("/appointments");
  const handleLogin = () => router.push("/auth");
  const handleLogout = () => {
    Alert.alert(t(language, "logout"), "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: t(language, "logout"), style: "destructive", onPress: logout },
    ]);
  };

  const menuItems = [
    {
      icon: "calendar",
      label: t(language, "appointments"),
      badge: upcoming > 0 ? upcoming.toString() : null,
      onPress: handleAppointments,
      color: "#3765AF",
    },
    {
      icon: "activity",
      label: t(language, "eddCalculator"),
      badge: null,
      onPress: handleEDD,
      color: "#EC4899",
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: c.headerBackground }]}>
        <Text style={styles.headerTitle}>{t(language, "you")}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: Platform.OS === "web" ? 34 + 84 + 20 : insets.bottom + 84 + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.profileCard, { backgroundColor: c.card, borderColor: c.border }]}>
          <View style={[styles.profileAvatar, { backgroundColor: "#3765AF" }]}>
            <Feather name="user" size={28} color="#FFFFFF" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: c.foreground }]}>
              {user ? user.username : t(language, "guest")}
            </Text>
            {user ? (
              <Text style={[styles.profileSub, { color: c.mutedForeground }]}>
                {user.role === "patient" ? t(language, "patient") : t(language, "doctor")} • {user.phone}
              </Text>
            ) : (
              <Text style={[styles.profileSub, { color: c.mutedForeground }]}>
                Not logged in
              </Text>
            )}
          </View>
          {!isLoggedIn ? (
            <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
              <Text style={styles.loginBtnText}>{t(language, "login")}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Feather name="log-out" size={16} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={[styles.sectionLabel, { color: c.mutedForeground }]}>HEALTH TOOLS</Text>

        <View style={[styles.menuGroup, { backgroundColor: c.card, borderColor: c.border }]}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                idx < menuItems.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: c.border,
                },
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                item.onPress();
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}18` }]}>
                <Feather name={item.icon as any} size={18} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, { color: c.foreground }]}>{item.label}</Text>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              <Feather name="chevron-right" size={16} color={c.mutedForeground} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: c.mutedForeground }]}>SETTINGS</Text>

        <View style={[styles.menuGroup, { backgroundColor: c.card, borderColor: c.border }]}>
          <View style={[styles.menuItem, { borderBottomWidth: 1, borderBottomColor: c.border }]}>
            <View style={[styles.menuIcon, { backgroundColor: "#F0F9FF" }]}>
              <Feather name="moon" size={18} color="#3765AF" />
            </View>
            <Text style={[styles.menuLabel, { color: c.foreground }]}>{t(language, "darkMode")}</Text>
            <Switch
              value={isDark}
              onValueChange={() => {
                Haptics.selectionAsync();
                toggleDark();
              }}
              trackColor={{ false: "#E2E8F0", true: "#3765AF" }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.langSection}>
            <View style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: "#F0FDF4" }]}>
                <Feather name="globe" size={18} color="#10B981" />
              </View>
              <Text style={[styles.menuLabel, { color: c.foreground }]}>{t(language, "language")}</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.langList}>
              {LANGUAGES.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={[
                    styles.langChip,
                    {
                      backgroundColor: language === lang.code ? "#3765AF" : c.muted,
                      borderColor: language === lang.code ? "#3765AF" : c.border,
                    },
                  ]}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setLanguage(lang.code);
                  }}
                >
                  <Text
                    style={[
                      styles.langChipText,
                      { color: language === lang.code ? "#FFFFFF" : c.foreground },
                    ]}
                  >
                    {lang.nativeLabel}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        <View style={[styles.disclaimer, { backgroundColor: c.muted, borderColor: c.border }]}>
          <Feather name="info" size={14} color={c.mutedForeground} />
          <Text style={[styles.disclaimerText, { color: c.mutedForeground }]}>
            PULSE is a healthcare platform. We connect you with medical professionals. Always consult a certified physician for medical advice.
          </Text>
        </View>
      </ScrollView>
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
  },
  scroll: { flex: 1 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: "700", marginBottom: 3 },
  profileSub: { fontSize: 13 },
  loginBtn: {
    backgroundColor: "#3765AF",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  loginBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },
  logoutBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 10,
    marginTop: 4,
  },
  menuGroup: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
  },
  badge: {
    backgroundColor: "#EF4444",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    marginRight: 4,
  },
  badgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
  langSection: {},
  langList: { paddingHorizontal: 14, paddingBottom: 12 },
  langChip: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1,
  },
  langChipText: { fontSize: 13, fontWeight: "600" },
  disclaimer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
});
