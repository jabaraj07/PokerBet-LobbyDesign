import "react-native-gesture-handler"; // must be FIRST
import "react-native-reanimated"; // also needed before any Reanimated usage

import {
  Dimensions,
  Image,
  PixelRatio,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import React from "react";
import Carousel from "react-native-reanimated-carousel";

// const {width} = Dimensions.get("window");

const Images =
  Platform.OS === "web"
    ? [
        {uri: "/images/191.jpg"},
        {uri: "/images/192.jpg"},
        {uri: "/images/195.jpg"},
        {uri: "/images/194.jpg"},
      ]
    : [
        require("../../asset/images/194.jpg"),
        require("../../asset/images/195.jpg"),
        require("../../asset/images/192.jpg"),
        require("../../asset/images/191.jpg"),
      ];

const ImageSlider = () => {
  const {width} = useWindowDimensions();
  return (
    <View style={styles.container}>
      <Carousel
        width={width}
        height={Platform.OS == "web" ? 300 : 180}
        autoPlay
        data={Images}
        scrollAnimationDuration={2000}
        renderItem={({item}) => (
          <Image
            // source={{uri: item}}
            source={typeof item === "string" ? {uri: item} : item}
            style={styles.image}
            resizeMode={Platform.OS == "web" ? "cover" : "cover"}
          />
        )}
      />
    </View>
  );
};

export default ImageSlider;

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    ...(Platform.OS === "web" && {objectFit: "contain"}),
  },
  container: {
    width: "100%",
    height: Platform.OS == "web" ? 320 : 200,
    overflow: "hidden",
    borderRadius: 10,
    // borderColor: "red",
    // borderWidth: 2,
  },
});
