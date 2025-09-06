import {Pressable, StyleSheet, Text, View} from "react-native";
import React, {useState} from "react";
import Icon from "react-native-vector-icons/FontAwesome";

const FirstFilter = ({isclick, setisclick}) => {
  const data = ["All-Games", "Puzzle", "Fun-Games"];
  // const [isclick, setisclick] = useState("All-Games");

  return (
    <View style={styles.container}>
      {data.map((item, index) => {
        return (
          <Pressable
            style={[styles.button, isclick == item && styles.click]}
            onPress={() => setisclick(item)}
            key={index}
          >
            <Text style={styles.text}>{item}</Text>
            {/* <Icon name="home" size={30} color="red" /> */}
          </Pressable>
        );
      })}
    </View>
  );
};

export default FirstFilter;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginTop: 5,
    backgroundColor: "#051232",
    justifyContent: "space-around",
    marginBottom: 5,
  },
  button: {
    borderWidth: 2,
    borderColor: "#2A3551",
    // padding: 10,
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 20,
    borderRadius: 10,
    backgroundColor: "#051232",
  },
  click: {
    backgroundColor: "#EE2562",
  },
  text: {
    color: "white",
  },
});
