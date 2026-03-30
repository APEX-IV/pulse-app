import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Doctor } from "../constants/doctors";
import { useApp } from "../context/AppContext";
import { t } from "../constants/i18n";

interface Props {
  doctor: Doctor;
  compact?: boolean;
}

const AVATAR_COLORS = ["#3765AF", "#10B981", "#EC4899", "#8B5CF6", "#F59E0B", "#EF4444"];

function getAvatarColor(id: string) {
  const idx = parseInt(id) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

function getInitials(name: string) {
  return name
    .replace("Dr. ", "")
    .replace("Pharm. ", "")
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
}

export default function DoctorCard({ doctor, compact = false }: Props) {
  const { language } = useApp();

  const handlePress = () => {
    router.push({ pathname: "/doctor/[id]", params: { id: doctor.id } });
  };

  if (compact) {
    return (
      <TouchableOpacity style={styles.compactCard} onPress={handlePress} activeOpacity={0.75}>
        <View style={[styles.compactAvatar, { backgroundColor: getAvatarColor(doctor.id) }]}>
          {doctor.id === "1" ? (
            <Image
              source={require("../assets/images/doctor-featured.png")}
              style={styles.compactAvatarImg}
            />
          ) : (
            <Text style={styles.compactInitials}>{getInitials(doctor.name)}</Text>
          )}
        </View>
        <View style={styles.compactInfo}>
          <Text style={styles.compactName} numberOfLines={1}>{doctor.name}</Text>
          <Text style={styles.compactSpec} numberOfLines={1}>{doctor.specialty}</Text>
          <View style={styles.ratingRow}>
            <Feather name="star" size={11} color="#F59E0B" />
            <Text style={styles.ratingText}>{doctor.rating}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.75}>
      <View style={styles.cardTop}>
        <View style={[styles.avatar, { backgroundColor: getAvatarColor(doctor.id) }]}>
          {doctor.id === "1" ? (
            <Image
              source={require("../assets/images/doctor-featured.png")}
              style={styles.avatarImg}
            />
          ) : (
            <Text style={styles.initials}>{getInitials(doctor.name)}</Text>
          )}
        </View>
        <View
          style={[
            styles.availBadge,
            { backgroundColor: doctor.available ? "#ECFDF5" : "#FEF2F2" },
          ]}
        >
          <View
            style={[
              styles.availDot,
              { backgroundColor: doctor.available ? "#10B981" : "#EF4444" },
            ]}
          />
          <Text
            style={[
              styles.availText,
              { color: doctor.available ? "#10B981" : "#EF4444" },
            ]}
          >
            {doctor.available ? t(language, "available") : "Busy"}
          </Text>
        </View>
      </View>
      <Text style={styles.name} numberOfLines={1}>{doctor.name}</Text>
      <Text style={styles.spec} numberOfLines={1}>{doctor.specialty}</Text>
      <Text style={styles.hospital} numberOfLines={1}>{doctor.hospital}</Text>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Feather name="star" size={13} color="#F59E0B" />
          <Text style={styles.statVal}>{doctor.rating}</Text>
          <Text style={styles.statLabel}>({doctor.reviews})</Text>
        </View>
        <View style={styles.stat}>
          <Feather name="briefcase" size={13} color="#3765AF" />
          <Text style={styles.statVal}>{doctor.experience}</Text>
          <Text style={styles.statLabel}>{t(language, "years")}</Text>
        </View>
        <View style={styles.fee}>
          <Text style={styles.feeText}>ETB {doctor.fee}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginRight: 14,
    width: 185,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImg: {
    width: 52,
    height: 52,
  },
  initials: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  availBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 4,
  },
  availDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  availText: {
    fontSize: 11,
    fontWeight: "600",
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  spec: {
    fontSize: 12,
    color: "#3765AF",
    fontWeight: "600",
    marginBottom: 2,
  },
  hospital: {
    fontSize: 11,
    color: "#64748B",
    marginBottom: 10,
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  statVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F172A",
  },
  statLabel: {
    fontSize: 11,
    color: "#64748B",
  },
  fee: {
    marginLeft: "auto" as any,
  },
  feeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#10B981",
  },
  // compact
  compactCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  compactAvatar: {
    width: 46,
    height: 46,
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  compactAvatarImg: {
    width: 46,
    height: 46,
  },
  compactInitials: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  compactInfo: {
    flex: 1,
  },
  compactName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  compactSpec: {
    fontSize: 12,
    color: "#3765AF",
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    color: "#F59E0B",
    fontWeight: "600",
  },
});
