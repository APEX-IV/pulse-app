import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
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

type Method = "naegele" | "ultrasound" | "ivf";

function calcEDD(lmpDateStr: string, method: Method, gestDays: number): { edd: Date; weeksPregnant: number } | null {
  const lmp = new Date(lmpDateStr);
  if (isNaN(lmp.getTime())) return null;

  let edd: Date;
  if (method === "naegele") {
    edd = new Date(lmp.getTime() + 280 * 86400000);
  } else if (method === "ultrasound") {
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - lmp.getTime()) / 86400000);
    const correction = gestDays - daysDiff;
    edd = new Date(lmp.getTime() + (280 + correction) * 86400000);
  } else {
    edd = new Date(lmp.getTime() + 266 * 86400000);
  }

  const today = new Date();
  const msPregnant = today.getTime() - lmp.getTime();
  const daysPregnant = Math.max(0, Math.floor(msPregnant / 86400000));
  const weeksPregnant = Math.floor(daysPregnant / 7);

  return { edd, weeksPregnant };
}

export default function EDDScreen() {
  const { language, isDark } = useApp();
  const c = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const [lmp, setLmp] = useState("");
  const [method, setMethod] = useState<Method>("naegele");
  const [ultrasoundWeeks, setUltrasoundWeeks] = useState("12");
  const [result, setResult] = useState<{ edd: Date; weeksPregnant: number } | null>(null);
  const [error, setError] = useState("");

  const methods: { key: Method; label: string }[] = [
    { key: "naegele", label: t(language, "naegele") },
    { key: "ultrasound", label: t(language, "ultrasound") },
    { key: "ivf", label: t(language, "ivf") },
  ];

  const handleCalc = () => {
    setError("");
    if (!lmp) {
      setError("Please enter the date of your last menstrual period.");
      return;
    }
    const gestDays = parseFloat(ultrasoundWeeks) * 7;
    const res = calcEDD(lmp, method, gestDays);
    if (!res) {
      setError("Invalid date format. Please use YYYY-MM-DD.");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setResult(res);
  };

  const formatDate = (d: Date) =>
    d.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: c.headerBackground }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>{t(language, "eddTitle")}</Text>
          <Text style={styles.headerSub}>{t(language, "eddSubtitle")}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: Platform.OS === "web" ? 34 + 20 : insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
          <Text style={[styles.label, { color: c.foreground }]}>{t(language, "lmpDate")}</Text>
          <TextInput
            style={[styles.input, { backgroundColor: c.muted, color: c.foreground, borderColor: c.border }]}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={c.mutedForeground}
            value={lmp}
            onChangeText={setLmp}
            keyboardType="numeric"
          />

          <Text style={[styles.label, { color: c.foreground, marginTop: 16 }]}>{t(language, "calcMethod")}</Text>
          <View style={styles.methodRow}>
            {methods.map((m) => (
              <TouchableOpacity
                key={m.key}
                style={[
                  styles.methodChip,
                  {
                    backgroundColor: method === m.key ? "#3765AF" : c.muted,
                    borderColor: method === m.key ? "#3765AF" : c.border,
                    flex: 1,
                  },
                ]}
                onPress={() => {
                  Haptics.selectionAsync();
                  setMethod(m.key);
                  setResult(null);
                }}
              >
                <Text
                  style={[
                    styles.methodText,
                    { color: method === m.key ? "#FFFFFF" : c.foreground },
                  ]}
                  numberOfLines={2}
                >
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {method === "ultrasound" && (
            <View style={{ marginTop: 14 }}>
              <Text style={[styles.label, { color: c.foreground }]}>Gestational age at ultrasound (weeks)</Text>
              <TextInput
                style={[styles.input, { backgroundColor: c.muted, color: c.foreground, borderColor: c.border }]}
                placeholder="e.g. 12"
                placeholderTextColor={c.mutedForeground}
                value={ultrasoundWeeks}
                onChangeText={setUltrasoundWeeks}
                keyboardType="numeric"
              />
            </View>
          )}

          {error ? (
            <View style={styles.errorBox}>
              <Feather name="alert-circle" size={14} color="#EF4444" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <TouchableOpacity style={styles.calcBtn} onPress={handleCalc}>
            <Feather name="calendar" size={18} color="#FFFFFF" />
            <Text style={styles.calcBtnText}>{t(language, "calculate")}</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={[styles.resultCard, { backgroundColor: "#EFF6FF", borderColor: "#3765AF" }]}>
            <View style={styles.resultHeader}>
              <Feather name="heart" size={20} color="#EC4899" />
              <Text style={styles.resultTitle}>{t(language, "yourEdd")}</Text>
            </View>
            <Text style={styles.eddDate}>{formatDate(result.edd)}</Text>
            <View style={styles.weeksBadge}>
              <Text style={styles.weeksText}>
                {result.weeksPregnant} {t(language, "weeksPregnant")}
              </Text>
            </View>

            <View style={[styles.progressBarBg]}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${Math.min(100, (result.weeksPregnant / 40) * 100)}%` as any },
                ]}
              />
            </View>
            <Text style={styles.progressLabel}>
              {result.weeksPregnant} / 40 weeks
            </Text>

            <View style={styles.disclaimerRow}>
              <Feather name="info" size={12} color="#64748B" />
              <Text style={styles.disclaimer}>{t(language, "disclaimer")}</Text>
            </View>
          </View>
        )}

        <View style={[styles.infoCard, { backgroundColor: c.card, borderColor: c.border }]}>
          <Text style={[styles.infoTitle, { color: c.foreground }]}>About EDD</Text>
          <Text style={[styles.infoText, { color: c.mutedForeground }]}>
            An Estimated Delivery Date (EDD) is when a pregnant woman is expected to give birth. A normal pregnancy lasts 38–42 weeks.
          </Text>
          <Text style={[styles.infoSubTitle, { color: c.foreground }]}>Calculation Methods</Text>
          <Text style={[styles.infoText, { color: c.mutedForeground }]}>
            <Text style={{ fontWeight: "700" }}>Naegele's Rule:</Text> Adds 280 days (40 weeks) to the first day of LMP.{"\n\n"}
            <Text style={{ fontWeight: "700" }}>Ultrasound Dating:</Text> Most accurate, especially in the first trimester.{"\n\n"}
            <Text style={{ fontWeight: "700" }}>IVF Transfer:</Text> EDD is 266 days (38 weeks) from LMP.
          </Text>
        </View>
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
  headerSub: { color: "rgba(255,255,255,0.65)", fontSize: 12 },
  scroll: { flex: 1 },
  card: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 8 },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  methodRow: { flexDirection: "row", gap: 8 },
  methodChip: {
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  methodText: { fontSize: 12, fontWeight: "600", textAlign: "center" },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    padding: 10,
    marginTop: 12,
  },
  errorText: { color: "#EF4444", fontSize: 13 },
  calcBtn: {
    backgroundColor: "#3765AF",
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 18,
  },
  calcBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  resultCard: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1.5,
    marginBottom: 16,
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  resultTitle: { fontSize: 15, fontWeight: "700", color: "#0F172A" },
  eddDate: {
    fontSize: 20,
    fontWeight: "800",
    color: "#3765AF",
    marginBottom: 12,
  },
  weeksBadge: {
    backgroundColor: "#DBEAFE",
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 14,
  },
  weeksText: { color: "#1D4ED8", fontWeight: "700", fontSize: 13 },
  progressBarBg: {
    height: 8,
    backgroundColor: "#BFDBFE",
    borderRadius: 4,
    marginBottom: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: 8,
    backgroundColor: "#3765AF",
    borderRadius: 4,
  },
  progressLabel: { fontSize: 12, color: "#64748B", marginBottom: 12 },
  disclaimerRow: { flexDirection: "row", alignItems: "flex-start", gap: 6 },
  disclaimer: { flex: 1, fontSize: 12, color: "#64748B", lineHeight: 17 },
  infoCard: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    marginBottom: 16,
  },
  infoTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  infoSubTitle: { fontSize: 14, fontWeight: "700", marginTop: 12, marginBottom: 6 },
  infoText: { fontSize: 13, lineHeight: 20 },
});
