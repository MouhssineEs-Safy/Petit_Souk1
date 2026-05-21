import React from "react";
import { StyleSheet, Text, View } from "react-native";

const app = () => {
  return (
    <View>
      <Text>App</Text>
    </View>
  );
};

export default app;

const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
});
