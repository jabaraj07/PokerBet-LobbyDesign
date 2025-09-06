// import React from "react"; // ✅ Add this line
// import {AppRegistry} from "react-native";
// import App from "./App";
// import {name as appName} from "./app.json";
// import {createRoot} from "react-dom/client";

// AppRegistry.registerComponent(appName, () => App);

// const appRoot = document.getElementById("app");
// const root = createRoot(appRoot);

// root.render(<App />);

import "react-native-gesture-handler"; // ✅ MUST be first
import "react-native-reanimated"; // ✅ Reanimated gesture support

import React from "react";
import {AppRegistry} from "react-native";
import App from "./App";
import {name as appName} from "./app.json";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {createRoot} from "react-dom/client";

// Register main app component (used by AppRegistry.runApplication)
AppRegistry.registerComponent(appName, () => App);

// Wrap App with GestureHandlerRootView for Web support
const Root = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <App />
  </GestureHandlerRootView>
);

const appRoot = document.getElementById("app");
const root = createRoot(appRoot);

root.render(<Root />); // ✅ render wrapped App
