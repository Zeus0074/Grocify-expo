import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Image, ImageRef } from "expo-image";

export default function Index() {
  return (
    <View className="bg-purple-500" style={styles.container}>
      <Text className="text-orange-500 text-5xl">Hello</Text>
    <Image
      source="https://picsum.photos/200"
      style={{ width: 200, height: 200 }}
    />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
