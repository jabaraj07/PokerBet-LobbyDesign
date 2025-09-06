const path = require("path");
const webpack = require("webpack");

module.exports = {
  entry: path.resolve(__dirname, "index.web.js"),
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
  resolve: {
    alias: {
      "react-native$": "react-native-web",
    },
    extensions: [".web.js", ".js", ".ts", ".tsx"],
    fallback: {
      process: require.resolve("process/browser"), // ✅ Add process polyfill
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|ts|tsx)$/,
        exclude:
          /node_modules\/(?!(react-native-reanimated|react-native-vector-icons|@react-navigation)\/).*/,
        use: {
          loader: "babel-loader",
          // options: {
          //   presets: ["@babel/preset-env", "@babel/preset-react", "@babel/preset-typescript"],
          //   plugins: ["react-native-reanimated/plugin"],
          // },
        },
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[hash].[ext]",
              outputPath: "assets/",
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new webpack.ProvidePlugin({
      process: "process/browser", // ✅ Inject process into browser
    }),
    new webpack.DefinePlugin({
      __DEV__: JSON.stringify(true), // ✅ Add this line to define __DEV__
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, "public"),
    },
    hot: true,
    port: 8085,
  },
  mode: "development",
};

// const path = require("path");
// const webpack = require("webpack");

// module.exports = {
//   entry: path.resolve(__dirname, "index.web.js"),
//   output: {
//     filename: "bundle.js",
//     path: path.resolve(__dirname, "dist"),
//   },
//   resolve: {
//     alias: {
//       "react-native$": "react-native-web",
//     },
//     extensions: [".web.js", ".js", ".ts", ".tsx"],
//   },
//   module: {
//     rules: [
//       {
//         test: /\.(js|ts|tsx)$/,
//         exclude: /node_modules/,
//         use: "babel-loader",
//       },
//       {
//         test: /\.(png|jpe?g|gif|svg)$/i,

//         use: [
//           {
//             loader: "file-loader",
//             options: {
//               name: "[name].[hash].[ext]",
//               outputPath: "assets/",
//             },
//           },
//         ],
//       },
//     ],
//   },
//   plugins: [new webpack.HotModuleReplacementPlugin()],
//   devServer: {
//     static: {
//       directory: path.join(__dirname, "public"),
//     },
//     hot: true,
//     port: 8080,
//   },
//   mode: "development",
// };

// const path = require("path");
// const webpack = require("webpack");

// module.exports = {
//   entry: path.resolve(__dirname, "index.web.js"),
//   output: {
//     filename: "bundle.js",
//     path: path.resolve(__dirname, "dist"),
//   },
//   resolve: {
//     alias: {
//       "react-native$": "react-native-web",
//     },
//     extensions: [".web.js", ".js", ".ts", ".tsx"],
//   },
//   module: {
//     rules: [
//       {
//         test: /\.(js|ts|tsx)$/,
//         exclude:
//           /node_modules\/(?!(react-native-reanimated|react-native-vector-icons|@react-navigation)\/).*/,
//         use: {
//           loader: "babel-loader",
//           options: {
//             presets: ["@babel/preset-env", "@babel/preset-react", "@babel/preset-typescript"],
//             plugins: ["react-native-reanimated/plugin"],
//           },
//         },
//       },
//       {
//         test: /\.(png|jpe?g|gif|svg)$/i,
//         use: [
//           {
//             loader: "file-loader",
//             options: {
//               name: "[name].[hash].[ext]",
//               outputPath: "assets/",
//             },
//           },
//         ],
//       },
//     ],
//   },
//   plugins: [new webpack.HotModuleReplacementPlugin()],
//   devServer: {
//     static: {
//       directory: path.join(__dirname, "public"),
//     },
//     hot: true,
//     port: 8080,
//   },
//   mode: "development",
// };
