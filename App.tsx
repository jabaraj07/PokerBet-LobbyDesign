import "react-native-gesture-handler"; // must be FIRST
import "react-native-reanimated"; // also needed before any Reanimated usage

import {Platform, StyleSheet, Text, View} from "react-native";
import React from "react";
import {NavigationContainer} from "@react-navigation/native";
import {createDrawerNavigator} from "@react-navigation/drawer";
import HomeScreen from "./Screen/HomeScreen";

const Drawer = createDrawerNavigator();
const App = () => {
  return (
    <View style={styles.container}>
      <HomeScreen />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
