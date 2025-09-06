import {Dimensions, Platform, StyleSheet, Text, View} from "react-native";
import React, {useEffect, useState} from "react";
import {ScrollView, TouchableWithoutFeedback} from "react-native-gesture-handler";
import ImageSlider from "./ImageSlider";
import FirstFilter from "./FirstFilter";
import SecondFilter from "./SecondFilter";
import Checkbox from "./Checkbox";
import FlatListComponent from "./FlatListComponent";
import {allGameData} from "../../src/data/GameData";

const FirstPageComponent = () => {
  const [isclick, setisclick] = useState("All-Games");
  const [box1, setbox1] = useState<string | null>(null);
  const [isclick1, setisclick1] = useState<number | null>(null);
  const [option, setoption] = useState<null | {type: string; value: any}>(null);

  const [isLandscape, setIsLandscape] = useState(
    Dimensions.get("window").width > Dimensions.get("window").height,
  );

  useEffect(() => {
    const onChange = ({window}) => {
      setIsLandscape(window.width > window.height);
    };

    const subscription = Dimensions.addEventListener("change", onChange);

    return () => {
      subscription?.remove();
    };
  }, []);

  const resetFilter = () => {
    setisclick("All-Games");
    setbox1(null);
    setisclick1(null);
    setoption(null);
  };

  const filteredGames = allGameData.filter(item => {
    const categoryMatch = isclick === "All-Games" || item.category == isclick;
    const TourneyMatch = box1 == "My Tourney" ? item.My_Tourney : true;
    const TicketMatch = box1 == "My Ticket" ? item.Ticket : true;
    const LateRegMatch = box1 == "Late Reg" ? item.Late_Reg : true;
    let optionMatch = true;
    if (option) {
      const {type, value} = option;

      if (type == "prize") {
        if (value == "100 - 200") optionMatch = item.prize >= 100 && item.prize <= 200;
        else if (value == "200 - 1000") optionMatch = item.prize >= 200 && item.prize <= 1000;
        else if (value == ">1000") optionMatch = item.prize > 1000;
      } else if (type == "winners") {
        optionMatch = item.winners === value;
      } else if (type == "players") {
        optionMatch = item.playerCount === value;
      } else if (type == "Entry") {
        optionMatch = item.entryFees === value;
      }
    }

    return categoryMatch && TourneyMatch && TicketMatch && LateRegMatch && optionMatch;
  });

  // console.log("Selected Winner Option:", option);
  // console.log("Filtered games:", filteredGames.length);
  return (
    <View style={{flex: 1}}>
      {isLandscape ? (
        <View style={styles.container}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <TouchableWithoutFeedback onPressIn={() => setisclick1(null)}>
              <View style={{backgroundColor: "#051232"}}>
                <ImageSlider />
                <FirstFilter isclick={isclick} setisclick={setisclick} />
              </View>
            </TouchableWithoutFeedback>

            <SecondFilter
              isclick1={isclick1}
              setisclick1={setisclick1}
              option={option}
              setoption={setoption}
              resetFilter={resetFilter}
            />
            <TouchableWithoutFeedback onPressIn={() => setisclick1(null)}>
              <Checkbox box1={box1} setbox1={setbox1} />
              <FlatListComponent allGameData={filteredGames} />
            </TouchableWithoutFeedback>
          </ScrollView>
        </View>
      ) : (
        <View style={styles.container}>
          <View style={{backgroundColor: "#051232"}}>
            <TouchableWithoutFeedback onPressIn={() => setisclick1(null)}>
              <ImageSlider />
              <FirstFilter isclick={isclick} setisclick={setisclick} />
            </TouchableWithoutFeedback>
          </View>

          <SecondFilter
            isclick1={isclick1}
            setisclick1={setisclick1}
            option={option}
            setoption={setoption}
            resetFilter={resetFilter}
          />
          <TouchableWithoutFeedback onPressIn={() => setisclick1(null)}>
            <Checkbox box1={box1} setbox1={setbox1} />
          </TouchableWithoutFeedback>
          <FlatListComponent allGameData={filteredGames} />
        </View>
      )}
    </View>
  );
};

export default FirstPageComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  // flexGrow: 1,
  backgroundColor: "#081027",
  },
});
