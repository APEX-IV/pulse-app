import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../../constants/colors";
import { DOCTORS } from "../../constants/doctors";
import { t } from "../../constants/i18n";
import { useApp } from "../../context/AppContext";

export default function DoctorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { language, isDark, isLoggedIn, addAppointment } = useApp();
  const c = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();
  const doctor = DOCTORS.find((d) => d.id === id);
  const [termsShown, setTermsShown] = useState(false);
  const [paymentShown, setPaymentShown] = useState(false);

  if (!doctor) {
    return (
      <View style={[styles.container, { backgroundColor: c.background }]}>
        <Text style={{ color: c.foreground, margin: 40 }}>Doctor not found.</Text>
      </View>
    );
  }

  const handleBook = () => {
    if (!isLoggedIn) {
      Alert.alert(
        t(language, "loginRequired"),
        t(language, "loginRequiredDesc"),
        [
          { text: "Cancel", style: "cancel" },
          { text: t(language, "login"), onPress: () => router.push("/auth") },
        ]
      );
      return;
    }
    setTermsShown(true);
  };

  const handleAcceptTerms = () => {
    setTermsShown(false);
    setPaymentShown(true);
  };

  const handlePay = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setPaymentShown(false);
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    addAppointment({
      id,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: new Date(Date.now() + 86400000 * 2).toLocaleDateString(),
      time: "10:00 AM",
      status: "upcoming",
    });
    Alert.alert(
      "Appointment Booked!",
      `${t(language, "confirmationSent")}\n\nYour appointment with ${doctor.name} is confirmed.`,
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  const AVATAR_BG = ["#3765AF", "#10B981", "#EC4899", "#8B5CF6", "#F59E0B", "#EF4444"];
  const avatarBg = AVATAR_BG[parseInt(doctor.id) % AVATAR_BG.length];

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.heroSection, { backgroundColor: c.headerBackground, paddingTop: Platform.OS === "web" ? 67 : insets.top }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={[styles.heroAvatar, { backgroundColor: avatarBg }]}>
          <Text style={styles.heroInitials}>
            {doctor.name.replace("Dr. ", "").replace("Pharm. ", "").split(" ").slice(0, 2).map((n) => n[0]).join("")}
          </Text>
        </View>
        <Text style={styles.heroName}>{doctor.name}</Text>
        <Text style={styles.heroSpec}>{doctor.specialty}</Text>

        <View style={styles.heroStats}>
          <View style={styles.heroStat}>
            <Text style={styles.heroStatVal}>{doctor.rating}</Text>
            <Text style={styles.heroStatLabel}>{t(language, "rating")}</Text>
          </View>
          <View style={styles.heroStatDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroStatVal}>{doctor.experience}</Text>
            <Text style={styles.heroStatLabel}>{t(language, "experience")}</Text>
          </View>
          <View style={styles.heroStatDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroStatVal}>{doctor.reviews}</Text>
            <Text style={styles.heroStatLabel}>{t(language, "reviews")}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.infoCard, { backgroundColor: c.card, borderColor: c.border }]}>
          <View style={styles.infoRow}>
            <Feather name="map-pin" size={16} color="#3765AF" />
            <View>
              <Text style={[styles.infoLabel, { color: c.mutedForeground }]}>Hospital</Text>
              <Text style={[styles.infoValue, { color: c.foreground }]}>{doctor.hospital}</Text>
            </View>
          </View>
          <View style={[styles.infoDivider, { backgroundColor: c.border }]} />
          <View style={styles.infoRow}>
            <Feather name="navigation" size={16} color="#10B981" />
            <View>
              <Text style={[styles.infoLabel, { color: c.mutedForeground }]}>Location</Text>
              <Text style={[styles.infoValue, { color: c.foreground }]}>{doctor.location}</Text>
            </View>
          </View>
          <View style={[styles.infoDivider, { backgroundColor: c.border }]} />
          <View style={styles.infoRow}>
            <Feather name="dollar-sign" size={16} color="#F59E0B" />
            <View>
              <Text style={[styles.infoLabel, { color: c.mutedForeground }]}>Consultation Fee</Text>
              <Text style={[styles.infoValue, { color: c.foreground }]}>ETB {doctor.fee}</Text>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: c.foreground }]}>About</Text>
        <Text style={[styles.bio, { color: c.mutedForeground }]}>{doctor.bio}</Text>

        <Text style={[styles.sectionTitle, { color: c.foreground }]}>Certifications</Text>
        {doctor.certifications.map((cert) => (
          <View key={cert} style={styles.certRow}>
            <Feather name="check-circle" size={14} color="#10B981" />
            <Text style={[styles.certText, { color: c.foreground }]}>{cert}</Text>
          </View>
        ))}
      </ScrollView>

      <View
        style={[
          styles.bookBar,
          {
            backgroundColor: c.card,
            borderTopColor: c.border,
            paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 8,
          },
        ]}
      >
        <View>
          <Text style={[styles.feeLabel, { color: c.mutedForeground }]}>Consultation Fee</Text>
          <Text style={[styles.feeValue, { color: c.foreground }]}>ETB {doctor.fee}</Text>
        </View>
        <TouchableOpacity
          style={[styles.bookBtn, { opacity: doctor.available ? 1 : 0.5 }]}
          onPress={handleBook}
          disabled={!doctor.available}
        >
          <Text style={styles.bookBtnText}>{t(language, "bookAppointment")}</Text>
        </TouchableOpacity>
      </View>

      {termsShown && (
        <View style={styles.overlay}>
          <View style={[styles.modal, { backgroundColor: c.card }]}>
            <Text style={[styles.modalTitle, { color: c.foreground }]}>{t(language, "termsTitle")}</Text>
            <Text style={[styles.modalBody, { color: c.mutedForeground }]}>{t(language, "termsDesc")}</Text>
            <TouchableOpacity style={styles.acceptBtn} onPress={handleAcceptTerms}>
              <Text style={styles.acceptBtnText}>{t(language, "accept")}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setTermsShown(false)} style={styles.cancelLink}>
              <Text style={[styles.cancelText, { color: c.mutedForeground }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {paymentShown && (
        <View style={styles.overlay}>
          <View style={[styles.modal, { backgroundColor: c.card }]}>
            <Text style={[styles.modalTitle, { color: c.foreground }]}>{t(language, "paymentTitle")}</Text>
            <View style={styles.payRow}>
              <Text style={[styles.payLabel, { color: c.mutedForeground }]}>Doctor</Text>
              <Text style={[styles.payValue, { color: c.foreground }]}>{doctor.name}</Text>
            </View>
            <View style={styles.payRow}>
              <Text style={[styles.payLabel, { color: c.mutedForeground }]}>Amount</Text>
              <Text style={[styles.payValue, { color: c.foreground }]}>ETB {doctor.fee}</Text>
            </View>
            <TouchableOpacity style={styles.telebirrBtn} onPress={handlePay}>
              <Feather name="credit-card" size={18} color="#FFFFFF" />
              <Text style={styles.telebirrText}>{t(language, "payWithTelebirr")}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setPaymentShown(false)} style={styles.cancelLink}>
              <Text style={[styles.cancelText, { color: c.mutedForeground }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroSection: {
    alignItems: "center",
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  backBtn: {
    alignSelf: "flex-start",
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroAvatar: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  heroInitials: { color: "#FFFFFF", fontSize: 28, fontWeight: "700" },
  heroName: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", marginBottom: 4 },
  heroSpec: { color: "rgba(255,255,255,0.75)", fontSize: 14, marginBottom: 16 },
  heroStats: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 20,
    gap: 20,
  },
  heroStat: { alignItems: "center" },
  heroStatVal: { color: "#FFFFFF", fontSize: 18, fontWeight: "800" },
  heroStatLabel: { color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 2 },
  heroStatDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.2)" },
  scroll: { flex: 1 },
  infoCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  infoRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingVertical: 4 },
  infoLabel: { fontSize: 11, marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: "600" },
  infoDivider: { height: 1, marginVertical: 8 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 10, marginTop: 4 },
  bio: { fontSize: 14, lineHeight: 22, marginBottom: 20 },
  certRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  certText: { fontSize: 14, fontWeight: "500" },
  bookBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  feeLabel: { fontSize: 12, marginBottom: 2 },
  feeValue: { fontSize: 18, fontWeight: "800" },
  bookBtn: {
    backgroundColor: "#3765AF",
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  bookBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    borderRadius: 20,
    padding: 24,
    width: "100%",
    maxWidth: 380,
  },
  modalTitle: { fontSize: 20, fontWeight: "800", marginBottom: 12 },
  modalBody: { fontSize: 14, lineHeight: 22, marginBottom: 20 },
  acceptBtn: {
    backgroundColor: "#3765AF",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  acceptBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  cancelLink: { alignItems: "center", paddingVertical: 8 },
  cancelText: { fontSize: 14 },
  payRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  payLabel: { fontSize: 14 },
  payValue: { fontSize: 14, fontWeight: "700" },
  telebirrBtn: {
    backgroundColor: "#10B981",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 10,
    marginTop: 10,
  },
  telebirrText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
});
