// import {
//   Dimensions,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import React, {useEffect, useRef, useState} from "react";
// import {Animated, Easing} from "react-native";

// const getDrawerWidth = () => {
//   const SCREEN_WIDTH = Dimensions.get("window").width;
//   return Platform.OS === "web" ? SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.5;
// };

// const DrawerNavbar = ({visible, onTabChange, onClose}) => {
//   const [drawerWidth, setDrawerWidth] = useState(getDrawerWidth());

//   const drawAnim = useRef(new Animated.Value(-drawerWidth)).current;
//   const backdropAnim = useRef(new Animated.Value(0)).current;

//   // Update drawer width on orientation change
//   // useEffect(() => {
//   //   const updateDimensions = () => {
//   //     const width = getDrawerWidth();
//   //     setDrawerWidth(width);
//   //   };

//   //   Dimensions.addEventListener("change", updateDimensions);
//   //   return () => Dimensions.removeEventListener("change", updateDimensions);
//   // }, []);

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener("change", () => {
//       const width = getDrawerWidth();
//       setDrawerWidth(width);
//     });

//     return () => subscription.remove();
//   }, []);

//   // Handle animation when drawer is opened/closed
//   useEffect(() => {
//     if (visible) {
//       Animated.parallel([
//         Animated.timing(drawAnim, {
//           toValue: 0,
//           duration: 300,
//           easing: Easing.out(Easing.ease),
//           useNativeDriver: false,
//         }),
//         Animated.timing(backdropAnim, {
//           toValue: 1,
//           duration: 300,
//           useNativeDriver: false,
//         }),
//       ]).start();
//     } else {
//       Animated.parallel([
//         Animated.timing(drawAnim, {
//           toValue: -drawerWidth,
//           duration: 300,
//           easing: Easing.in(Easing.ease),
//           useNativeDriver: false,
//         }),
//         Animated.timing(backdropAnim, {
//           toValue: 0,
//           duration: 300,
//           useNativeDriver: false,
//         }),
//       ]).start();
//     }
//   }, [visible]);

//   // Handle immediate drawer position update when drawerWidth changes
//   useEffect(() => {
//     if (visible) {
//       drawAnim.setValue(0);
//     } else {
//       drawAnim.setValue(-drawerWidth);
//     }
//   }, [drawerWidth]);

//   const handleTabChange = item => {
//     onTabChange(item);
//     onClose();
//   };

//   return (
//     <>
//       {/* Backdrop */}
//       <Animated.View
//         style={[
//           styles.backdrop,
//           {
//             opacity: backdropAnim,
//             pointerEvents: visible ? "auto" : "none",
//           },
//         ]}
//       >
//         <TouchableOpacity style={styles.backdropTouchable} onPress={onClose} activeOpacity={1} />
//       </Animated.View>

//       {/* Drawer */}
//       <Animated.View style={[styles.drawer, {left: drawAnim, width: drawerWidth}]}>
//         <View style={styles.container}>
//           <View style={styles.header}>
//             <Text style={styles.title}>Menu</Text>
//             <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//               <Text style={styles.close}>✕</Text>
//             </TouchableOpacity>
//           </View>

//           <ScrollView showsVerticalScrollIndicator={false}>
//             <View style={styles.menuItems}>
//               {["Home", "Profile", "Settings", "About"].map((item, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   onPress={() => handleTabChange(item)}
//                   style={styles.menuItem}
//                 >
//                   <Text style={styles.option}>{item}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </ScrollView>
//         </View>
//       </Animated.View>
//     </>
//   );
// };

// export default DrawerNavbar;

// const styles = StyleSheet.create({
//   backdrop: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//     zIndex: 10001,
//   },
//   backdropTouchable: {
//     flex: 1,
//   },
//   drawer: {
//     position: Platform.OS === "web" ? "fixed" : "absolute",
//     top: 0,
//     bottom: 0,
//     backgroundColor: "#333",
//     zIndex: 10002,
//     elevation: 20,
//     shadowOffset: {
//       width: 2,
//       height: 0,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//   },
//   container: {
//     flex: 1,
//     flexDirection: "column",
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#555",
//     backgroundColor: "#222",
//   },
//   title: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   closeButton: {
//     padding: 5,
//   },
//   close: {
//     color: "white",
//     fontSize: 20,
//     fontWeight: "bold",
//   },
//   menuItems: {
//     flex: 1,
//     paddingHorizontal: 15,
//     paddingTop: 20,
//   },
//   menuItem: {
//     marginBottom: 15,
//   },
//   option: {
//     color: "white",
//     fontSize: 16,
//     textAlign: "center",
//     borderWidth: 2,
//     borderColor: "red",
//     padding: 12,
//     borderRadius: 10,
//     backgroundColor: "#444",
//   },
// });

import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, {useEffect, useRef, useState} from "react";
import {Animated, Easing} from "react-native";

const getDrawerWidth = () => {
  const SCREEN_WIDTH = Dimensions.get("window").width;
  return Platform.OS === "web" ? SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.5;
};

const DrawerNavbar = ({visible, onTabChange, onClose}) => {
  const [drawerWidth, setDrawerWidth] = useState(getDrawerWidth());

  const drawAnim = useRef(new Animated.Value(-drawerWidth)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const subscription = Dimensions.addEventListener("change", () => {
      const width = getDrawerWidth();
      setDrawerWidth(width);
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const animateDrawer = (toValue, duration) => {
      Animated.parallel([
        Animated.timing(drawAnim, {
          toValue,
          duration,
          easing: visible ? Easing.out(Easing.ease) : Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: visible ? 1 : 0,
          duration,
          useNativeDriver: true,
        }),
      ]).start();
    };

    animateDrawer(visible ? 0 : -drawerWidth, visible ? 200 : 200);
  }, [visible]);

  // Handle immediate drawer position update when drawerWidth changes
  useEffect(() => {
    if (visible) {
      drawAnim.setValue(0);
    } else {
      drawAnim.setValue(-drawerWidth);
    }
  }, [drawerWidth]);

  const handleTabChange = item => {
    onTabChange(item);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <Animated.View
        style={[
          styles.backdrop,
          {
            opacity: backdropAnim,
            pointerEvents: visible ? "auto" : "none",
          },
        ]}
      >
        <TouchableOpacity style={styles.backdropTouchable} onPress={onClose} activeOpacity={1} />
      </Animated.View>

      {/* Drawer */}
      <Animated.View
        style={[styles.drawer, {width: drawerWidth, transform: [{translateX: drawAnim}]}]}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Menu</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.menuItems}>
              {["Home", "Profile", "Settings", "About"].map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleTabChange(item)}
                  style={styles.menuItem}
                >
                  <Text style={styles.option}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      </Animated.View>
    </>
  );
};

export default DrawerNavbar;

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 10001,
  },
  backdropTouchable: {
    flex: 1,
  },
  drawer: {
    position: Platform.OS === "web" ? "fixed" : "absolute",
    top: 0,
    bottom: 0,
    backgroundColor: "#333",
    zIndex: 10002,
    elevation: 20,
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  container: {
    flex: 1,
    flexDirection: "column",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#555",
    backgroundColor: "#222",
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 5,
  },
  close: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  menuItems: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  menuItem: {
    marginBottom: 15,
  },
  option: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    borderWidth: 2,
    borderColor: "red",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#444",
  },
});
