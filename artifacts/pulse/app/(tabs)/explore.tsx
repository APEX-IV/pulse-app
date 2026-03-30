import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AmbulanceButton from "../../components/AmbulanceButton";
import DoctorCard from "../../components/DoctorCard";
import colors from "../../constants/colors";
import { DOCTORS, SPECIALTIES } from "../../constants/doctors";
import { t } from "../../constants/i18n";
import { useApp } from "../../context/AppContext";

export default function ExploreScreen() {
  const { language, isDark } = useApp();
  const insets = useSafeAreaInsets();
  const c = isDark ? colors.dark : colors.light;
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("allSpecialists");

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filteredDoctors = DOCTORS.filter((d) => {
    const matchQuery =
      !query ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.specialty.toLowerCase().includes(query.toLowerCase());
    const matchCat =
      selectedCategory === "allSpecialists" || d.specialtyKey === selectedCategory;
    return matchQuery && matchCat;
  });

  const handleFindNearby = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (Platform.OS !== "web") {
      Linking.openURL("geo:9.032,38.742?q=hospitals+near+me");
    } else {
      Alert.alert("Find Nearby", "Opening maps for nearby healthcare providers...");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View
        style={[
          styles.header,
          { paddingTop: topPad + 12, backgroundColor: c.headerBackground },
        ]}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>{t(language, "appName")}</Text>
            <Text style={styles.tagline}>{t(language, "tagline")}</Text>
          </View>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => router.push("/notifications")}
          >
            <Feather name="bell" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <View style={[styles.searchBox, { backgroundColor: "rgba(255,255,255,0.12)" }]}>
            <Feather name="search" size={16} color="rgba(255,255,255,0.7)" />
            <TextInput
              style={styles.searchInput}
              placeholder={t(language, "search")}
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={query}
              onChangeText={setQuery}
            />
          </View>
          <TouchableOpacity style={styles.nearbyBtn} onPress={handleFindNearby}>
            <Feather name="map-pin" size={14} color="#FFFFFF" />
            <Text style={styles.nearbyText}>{t(language, "findNearby")}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 + 84 + 16 : insets.bottom + 84 + 16 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.foreground }]}>
            {t(language, "categories")}
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {SPECIALTIES.map((sp) => (
              <TouchableOpacity
                key={sp.key}
                style={[
                  styles.catChip,
                  {
                    backgroundColor:
                      selectedCategory === sp.key ? sp.color : c.card,
                    borderColor: selectedCategory === sp.key ? sp.color : c.border,
                  },
                ]}
                onPress={() => {
                  Haptics.selectionAsync();
                  setSelectedCategory(sp.key);
                }}
              >
                <View
                  style={[
                    styles.catIcon,
                    {
                      backgroundColor:
                        selectedCategory === sp.key
                          ? "rgba(255,255,255,0.25)"
                          : `${sp.color}20`,
                    },
                  ]}
                >
                  <Feather
                    name={sp.icon as any}
                    size={16}
                    color={selectedCategory === sp.key ? "#FFFFFF" : sp.color}
                  />
                </View>
                <Text
                  style={[
                    styles.catLabel,
                    {
                      color: selectedCategory === sp.key ? "#FFFFFF" : c.foreground,
                    },
                  ]}
                  numberOfLines={2}
                >
                  {t(language, sp.key)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {!query && selectedCategory === "allSpecialists" && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: c.foreground }]}>
                {t(language, "featuredSpecialists")}
              </Text>
              <TouchableOpacity onPress={() => setSelectedCategory("allSpecialists")}>
                <Text style={styles.seeAll}>{t(language, "seeAll")}</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {DOCTORS.filter((d) => d.available).slice(0, 5).map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: c.foreground }]}>
            {filteredDoctors.length} {t(language, "specialists")}
          </Text>
          {filteredDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} compact />
          ))}
          {filteredDoctors.length === 0 && (
            <View style={styles.empty}>
              <Feather name="search" size={36} color={c.mutedForeground} />
              <Text style={[styles.emptyText, { color: c.mutedForeground }]}>
                No specialists found
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <AmbulanceButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  greeting: {
    fontSize: 26,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 12,
    color: "rgba(255,255,255,0.65)",
    marginTop: 2,
  },
  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#FFFFFF",
  },
  nearbyBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3765AF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 6,
  },
  nearbyText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  scroll: { flex: 1 },
  section: { paddingHorizontal: 20, paddingTop: 20 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 14,
  },
  seeAll: { fontSize: 13, color: "#3765AF", fontWeight: "600" },
  catScroll: { marginBottom: 0 },
  catChip: {
    alignItems: "center",
    width: 80,
    marginRight: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 10,
  },
  catIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  catLabel: {
    fontSize: 10,
    fontWeight: "600",
    textAlign: "center",
  },
  empty: {
    alignItems: "center",
    paddingVertical: 40,
    gap: 10,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "500",
  },
});
