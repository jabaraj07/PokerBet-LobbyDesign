import {Pressable, StyleSheet, Text, View} from "react-native";
import React, {useState} from "react";

const options = ["My Tourney", "My Ticket", "Late Reg"];

const Checkbox = ({box1, setbox1}) => {
  //   const [box1, setbox1] = useState<string | null>(null);

  const handleToggle = (item: string) => {
    setbox1(pre => (pre != item ? item : null));
  };
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-around",
        backgroundColor: "#051232",
        padding: 15,
      }}
    >
      {options.map((item, index) => {
        return (
          <View key={index} style={{flexDirection: "row"}}>
            <Pressable style={{flexDirection: "row"}} onPress={() => handleToggle(item)}>
              <Pressable style={styles.box1} onPress={() => handleToggle(item)}>
                {box1 == item && <Text style={styles.checkmark}>✔</Text>}
              </Pressable>
              <Text style={[{color: "white", marginLeft: 5}, box1 == item && {color: "red"}]}>
                {item}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
};

export default Checkbox;

const styles = StyleSheet.create({
  box1: {
    borderWidth: 2,
    borderColor: "black",
    height: 20,
    width: 20,
    // justifyContent: "center",
    // alignItems: "center",
    textAlign: "center",
  },
  checkmark: {
    fontSize: 14,
    color: "green",
  },
});
