import React, { useState } from "react";
import { Text, View, Switch, StyleSheet } from "react-native";

export default function Index() {
  const [darkmode, setDarkmode] = useState(false);

  return (
    <View style={[styles.container, darkmode && styles.dark]}>
      <Text style={darkmode ? styles.textDark : styles.text}>
        Modo oscuro: {darkmode ? "ON" : "OFF"}
      </Text>

      <Switch
        style={styles.switch}
        value={darkmode}
        onValueChange={setDarkmode}
      />

      <View style={styles.lineSeparation}></View>

      <Text style={darkmode ? styles.textDark : styles.text}>Dark mode</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  dark: {backgroundColor: "#000"},
  text: {color: "#000", fontSize: 20, marginBottom: 20},
  textDark: {color: "#fff", fontSize: 20, marginBottom: 20},
  switch: {marginBottom: 20, transform: [{scaleX: 1.5}, {scaleY: 1.5}]},
  lineSeparation: {width: "100%", height: 1, backgroundColor: "#000", marginBottom: 20},
});