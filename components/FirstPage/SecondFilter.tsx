// import {
//   Button,
//   Platform,
//   Pressable,
//   StyleSheet,
//   Text,
//   TouchableWithoutFeedback,
//   View,
// } from "react-native";
// import React, {useState} from "react";
// import {TouchableOpacity} from "react-native-gesture-handler";

// const SecondFilter = ({isclick1, setisclick1, option, setoption, resetFilter}) => {
//   //   const [isclick, setisclick] = useState<number | null>(null);

//   const Options = [
//     {id: 1, title: "prize", subOption: ["100 - 200", "200 - 1000", ">1000"]},
//     {id: 2, title: "winners", subOption: [10, 20, 100]},
//     {id: 3, title: "players", subOption: [2, 5, 10, 25]},
//     {id: 4, title: "Entry", subOption: [100, 200, 500, 1000]},
//   ];

//   const handlepress = (item, item1) => {
//     setoption({type: item.title, value: item1});
//     setisclick1(null);
//   };
//   return (
//     <TouchableWithoutFeedback onPress={() => setisclick1(null)}>
//       <View style={styles.wrapper}>
//         <View style={styles.container}>
//           {Options.map((item, index) => (
//             <View key={index} style={styles.optionWrapper}>
//               <Pressable
//                 onPress={() => setisclick1(isclick1 === item.id ? null : item.id)}
//                 style={[styles.button, isclick1 === item.id && styles.activeButton]}
//               >
//                 <Text style={[styles.text, isclick1 === item.id && styles.MainText]}>
//                   {item.title}
//                 </Text>
//               </Pressable>

//               {isclick1 === item.id && (
//                 <View style={styles.subContainer}>
//                   {item.subOption.map((item1, index1) => (
//                     <Pressable
//                       key={index1}
//                       // onPress={() => setoption({type: item.title, value: item1})}
//                       onPressIn={() => handlepress(item, item1)}
//                       style={styles.subButton}
//                     >
//                       <Text style={styles.subText}>{item1}</Text>
//                     </Pressable>
//                   ))}
//                 </View>
//               )}
//             </View>
//           ))}
//           {/* <Button title="click" onPress={resetFilter} /> */}
//           <View style={{justifyContent: "center"}}>
//             <TouchableOpacity
//               style={{
//                 justifyContent: "center",
//                 alignItems: "center",
//                 backgroundColor: "red",
//                 padding: 5,
//                 borderRadius: 8,
//               }}
//               onPress={resetFilter}
//             >
//               <Text style={{color: "white"}}>Reset</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </TouchableWithoutFeedback>
//   );
// };

// export default SecondFilter;
// const styles = StyleSheet.create({
//   wrapper: {
//     backgroundColor: "#1F2A44",
//     paddingVertical: 10,
//     paddingHorizontal: 5,
//     zIndex: 1000,
//     elevation: 10,
//     // position: "relative",
//   },
//   container: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//   },
//   optionWrapper: {
//     position: "relative",
//     alignItems: "center",
//   },
//   button: {
//     padding: 15,
//     borderRadius: 8,
//     // backgroundColor: "#ffffff",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   activeButton: {
//     backgroundColor: "#F52C69",
//   },
//   text: {
//     color: "white",
//   },
//   MainText: {
//     color: "white",
//   },
//   subContainer: {
//     position: "absolute",
//     top: 60,
//     backgroundColor: "#051232",
//     padding: 10,
//     borderRadius: 10,
//     // zIndex: 10000,
//     // elevation: 5,
//   },
//   subButton: {
//     backgroundColor: "#DFF0D8",
//     marginBottom: 5,
//     borderRadius: 5,
//     padding: 5,
//     minWidth: 100,
//   },
//   subText: {
//     textAlign: "center",
//     color: "#333333",
//   },
// });

import {Platform, Pressable, StyleSheet, Text, TouchableWithoutFeedback, View} from "react-native";
import React from "react";
import {TouchableOpacity} from "react-native-gesture-handler";

const SecondFilter = ({isclick1, setisclick1, option, setoption, resetFilter}) => {
  const Options = [
    {id: 1, title: "prize", subOption: ["100 - 200", "200 - 1000", ">1000"]},
    {id: 2, title: "winners", subOption: [10, 20, 100]},
    {id: 3, title: "players", subOption: [2, 5, 10, 25]},
    {id: 4, title: "Entry", subOption: [100, 200, 500, 1000]},
  ];

  const handlePress = (item, item1) => {
    setoption({type: item.title, value: item1});
    setisclick1(null);
  };

  return (
    <TouchableWithoutFeedback onPress={() => setisclick1(null)}>
      <View style={styles.wrapper}>
        <View style={styles.container}>
          {Options.map(item => (
            <View key={item.id} style={styles.optionWrapper}>
              <Pressable
                onPress={() => setisclick1(isclick1 === item.id ? null : item.id)}
                style={[styles.button, isclick1 === item.id && styles.activeButton]}
              >
                <Text style={[styles.text, isclick1 === item.id && styles.activeText]}>
                  {item.title}
                </Text>
              </Pressable>

              {isclick1 === item.id && (
                <View style={styles.subContainer}>
                  {item.subOption.map((item1, index1) => (
                    <Pressable
                      key={index1}
                      onPressIn={() => handlePress(item, item1)}
                      style={styles.subButton}
                    >
                      <Text style={styles.subText}>{item1}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          ))}
          <View style={styles.resetWrapper}>
            <TouchableOpacity style={styles.resetButton} onPress={resetFilter}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default SecondFilter;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#1F2A44",
    paddingVertical: 10,
    paddingHorizontal: 5,
    zIndex: 10,
    elevation: 10,
    // position: "absolute",
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    position: "relative",
    zIndex: 10,
    
  },
  optionWrapper: {
    position: "relative",
    alignItems: "center",
    zIndex: 20,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#F52C69",
  },
  text: {
    color: "white",
  },
  activeText: {
    fontWeight: "bold",
    color: "white",
  },
  subContainer: {
    position: "absolute",
    top: Platform.OS === "ios" ? 45 : 40,
    backgroundColor: "#051232",
    padding: 10,
    borderRadius: 10,
    elevation: 20,
    zIndex: 1000,
  },
  subButton: {
    backgroundColor: "#DFF0D8",
    marginBottom: 5,
    borderRadius: 5,
    paddingVertical: 6,
    paddingHorizontal: 10,
    minWidth: 100,
  },
  subText: {
    textAlign: "center",
    color: "#333333",
  },
  resetWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  resetButton: {
    backgroundColor: "red",
    padding: 5,
    borderRadius: 8,
    marginLeft: 10,
  },
  resetText: {
    color: "white",
  },
});
