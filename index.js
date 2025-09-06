import "react-native-gesture-handler"; // ✅ MUST be first
import "react-native-reanimated"; // ✅ Required for carousel animations

import React from "react";
import {AppRegistry} from "react-native";
import App from "./App";
import {name as appName} from "./app.json";
import {GestureHandlerRootView} from "react-native-gesture-handler";

// ✅ Wrap your App with GestureHandlerRootView
const Root = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <App />
  </GestureHandlerRootView>
);

// ✅ Register the component for Android/iOS
AppRegistry.registerComponent(appName, () => Root);
