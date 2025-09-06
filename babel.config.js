// const isWeb = process.env.PLATFORM === "web";

module.exports = {
  presets: ["module:metro-react-native-babel-preset"],
  plugins: [
    ["@babel/plugin-transform-class-properties", {loose: true}],
    ["@babel/plugin-transform-private-methods", {loose: true}],
    ["@babel/plugin-transform-private-property-in-object", {loose: true}],
    "@babel/plugin-transform-export-namespace-from",
    "react-native-reanimated/plugin", // This should be listed last
  ],
};

/*


    */

// module.exports = {
//   presets: [
//     "@babel/preset-env",
//     "@babel/preset-react",
//     "@babel/preset-typescript", // if you're using TS
//   ],
//   plugins: [
//     "@babel/plugin-transform-export-namespace-from",
//     "react-native-reanimated/plugin", // required for reanimated
//   ],
//   env: {
//     development: {
//       plugins: [["@babel/plugin-transform-react-jsx-source"]],
//     },
//   },
// };
