import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import PulseIntro from "../components/PulseIntro";
import { router } from "expo-router";

export default function IndexScreen() {
  const [introShown, setIntroShown] = useState(true);

  const handleIntroFinish = () => {
    setIntroShown(false);
    router.replace("/(tabs)/explore");
  };

  return (
    <View style={styles.container}>
      {introShown && <PulseIntro onFinish={handleIntroFinish} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#202937",
  },
});
