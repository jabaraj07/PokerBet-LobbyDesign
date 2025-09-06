import {Button, Dimensions, Platform, StyleSheet, Text, View} from "react-native";
import React, {useEffect, useState} from "react";
import FirstPageComponent from "../../components/FirstPage/FirstPageComponent";
import Page1 from "../../components/SecondPage/Page1";
import Navbar from "../../components/FirstPage/Navbar";
import DrawerNavbar from "../../components/FirstPage/DrawerNavbar";

const HomeScreen = ({navigation}: any) => {
  const [drawerVisible, setdrawerVisible] = useState(false);
  const [CurrentTab, setCurrentTab] = useState("Home");

  const renderScreen = () => {
    // console.log("render function");

    switch (CurrentTab) {
      case "Page2":
        return <Page1 />;
      default:
        return <FirstPageComponent />;
    }
  };

  const changeVisible = () => {
    // console.log("Toggling drawer...");
    setdrawerVisible(prev => !prev);
  };
  return (
    <View style={{flex: 1, backgroundColor: "#051232"}}>
      {/* <FirstPageComponent /> */}
      <Navbar CurrentTab={CurrentTab} changeVisible={changeVisible} />

      <View style={styles.contentContainer}>{renderScreen()}</View>

      <DrawerNavbar
        visible={drawerVisible}
        onTabChange={setCurrentTab}
        onClose={() => setdrawerVisible(false)}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#081027",
  },
  contentContainer: {
    flex: 1,
    ...(Platform.OS === "web"
      ? {
          paddingTop: 60, // Height of navbar
        }
      : {}),
  },
});
