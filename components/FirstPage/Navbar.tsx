import React from "react";
import {Platform, StyleSheet, Text, TouchableOpacity, View} from "react-native";

const Navbar = ({CurrentTab, changeVisible}: {CurrentTab: string; changeVisible: () => void}) => {
  return (
    <View style={styles.navBar}>
      <View style={{flexDirection: "row"}}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => {
            // console.log("Menu button pressed");
            changeVisible();
          }}
        >
          <Text style={styles.menuText}>☰</Text>
        </TouchableOpacity>
        <Text
          style={{
            color: "white",
            fontSize: 18,
            padding: 6,
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {CurrentTab}
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View style={{flexDirection: "row", marginRight: 25}}>
          <Text style={{marginRight: 5, fontSize: 20}}>👛</Text>
          <Text style={styles.detailValue}>₹</Text>

          <Text style={{fontSize: 20, color: "white"}}>42000</Text>
        </View>
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: "white",
            padding: 8,
            borderRadius: 8,
            backgroundColor: "#F52C69",
          }}
          activeOpacity={0.6}
        >
          <Text style={{color: "white"}}>Add Cash</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  navBar: {
    backgroundColor: "#051232",
    padding: 10,
    justifyContent: "space-between",
    flexDirection: "row",
    height: 60,
    zIndex: 10000,
    width: "100%",
    ...(Platform.OS === "web"
      ? {
          position: "fixed",
          top: 0,
          left: 0,
        }
      : {}),
  },
  menuButton: {
    elevation: 20,
    alignSelf: "flex-start",
    marginRight: 10,
  },
  menuText: {
    fontSize: 24,
    color: "white",
  },
  detailValue: {
    color: "white",
    fontSize: 20,
    fontWeight: "500",
    marginRight: 3,
  },
});
