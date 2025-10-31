import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, FlatList } from "react-native";
import FetchAPIExample from "./FetchAPIExample";
import AxiosExample from "./AxiosExample";
import CustomHookExample from "./useAPI";

export default function App() {
  return (
    <View style={styles.container}>
      <FlatList
        data={[
          { id: "1", component: FetchAPIExample },
          { id: "2", component: AxiosExample },
          { id: "3", component: CustomHookExample },
        ]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <item.component />}
      />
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
