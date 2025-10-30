import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import FetchAPIExample from "./FetchAPIExample";

export default function App() {
  return (
    <View style={styles.container}>
      <FetchAPIExample />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
