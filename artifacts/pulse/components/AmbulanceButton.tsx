import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Alert,
  Animated,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../constants/colors";
import { useApp } from "../context/AppContext";
import { t } from "../constants/i18n";

const AMBULANCE_SERVICES = [
  { name: "Ethiopian Red Cross", phone: "907", location: "Addis Ababa", eta: "8 min" },
  { name: "St. Gabriel Hospital", phone: "+251115508800", location: "3.2 km away", eta: "12 min" },
  { name: "Black Lion Emergency", phone: "+251111239660", location: "5.1 km away", eta: "18 min" },
  { name: "National Emergency", phone: "911", location: "City-wide", eta: "10 min" },
];

export default function AmbulanceButton() {
  const [modalVisible, setModalVisible] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const insets = useSafeAreaInsets();
  const { language } = useApp();
  const c = colors.light;

  React.useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.88, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start(() => setModalVisible(true));
  };

  const callNumber = (phone: string, name: string) => {
    Alert.alert(
      "Call Ambulance",
      `Call ${name} at ${phone}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Call Now",
          style: "default",
          onPress: () => {
            if (Platform.OS !== "web") {
              Linking.openURL(`tel:${phone}`);
            } else {
              Alert.alert("Call", `Dialing ${phone}...`);
            }
          },
        },
      ]
    );
  };

  const bottomOffset = Platform.OS === "web" ? 34 + 84 + 16 : insets.bottom + 84 + 16;

  return (
    <>
      <Animated.View
        style={[
          styles.container,
          { bottom: bottomOffset, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Animated.View style={[styles.pulse, { transform: [{ scale: pulseAnim }] }]} />
        <TouchableOpacity style={styles.button} onPress={handlePress} activeOpacity={0.85}>
          <Feather name="phone-call" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setModalVisible(false)} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHeader}>
            <View style={styles.emergencyBadge}>
              <Text style={styles.emergencyText}>{t(language, "emergency")}</Text>
            </View>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Feather name="x" size={22} color="#64748B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.sheetTitle}>{t(language, "ambulance")}</Text>
          <Text style={styles.sheetSub}>{t(language, "ambulanceDesc")}</Text>

          <View style={styles.freeBadge}>
            <Feather name="shield" size={14} color="#10B981" />
            <Text style={styles.freeText}>{t(language, "free")} — No payment required</Text>
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {AMBULANCE_SERVICES.map((svc) => (
              <TouchableOpacity
                key={svc.phone}
                style={styles.svcCard}
                onPress={() => callNumber(svc.phone, svc.name)}
                activeOpacity={0.7}
              >
                <View style={styles.svcIcon}>
                  <Feather name="truck" size={20} color="#EF4444" />
                </View>
                <View style={styles.svcInfo}>
                  <Text style={styles.svcName}>{svc.name}</Text>
                  <Text style={styles.svcLocation}>{svc.location}</Text>
                </View>
                <View style={styles.svcRight}>
                  <Text style={styles.svcEta}>{svc.eta}</Text>
                  <View style={styles.callBtn}>
                    <Feather name="phone" size={16} color="#FFFFFF" />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 20,
    zIndex: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  pulse: {
    position: "absolute",
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "rgba(239, 68, 68, 0.25)",
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    maxHeight: "70%",
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E2E8F0",
    alignSelf: "center",
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  emergencyBadge: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  emergencyText: {
    color: "#EF4444",
    fontWeight: "700",
    fontSize: 12,
    letterSpacing: 1,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 4,
  },
  sheetSub: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 12,
  },
  freeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 16,
  },
  freeText: {
    color: "#10B981",
    fontWeight: "600",
    fontSize: 13,
  },
  list: {
    flex: 1,
  },
  svcCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  svcIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  svcInfo: {
    flex: 1,
  },
  svcName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  svcLocation: {
    fontSize: 12,
    color: "#64748B",
  },
  svcRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  svcEta: {
    fontSize: 12,
    color: "#3765AF",
    fontWeight: "600",
  },
  callBtn: {
    backgroundColor: "#EF4444",
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
