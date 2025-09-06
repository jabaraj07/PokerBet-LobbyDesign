import {Platform, StyleSheet, Text, View} from "react-native";
import React from "react";

const Page1 = () => {
  return (
    <View
      style={{flex: 1, height: Platform.OS == "web" ? "100vh" : "100%", justifyContent: "center"}}
    >
      <Text>Page1</Text>
    </View>
  );
};

export default Page1;

const styles = StyleSheet.create({});
