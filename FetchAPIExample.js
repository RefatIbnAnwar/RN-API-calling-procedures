import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Button,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function fetchAPIExample() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);
      // check whether response is ok
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} `);
      }
      const json = await response.json();
      setData(json.slice(0, 5));
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>1. Fetch API</Text>
      {loading && <ActivityIndicator size="large" />}
      {error && <Text style={styles.error}>Error: {error} </Text>}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text style={styles.item}>{item.title}</Text>}
        scrollEnabled={false}
      />
    </View>
  );
}

export default fetchAPIExample;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    padding: 15,
    marginVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginHorizontal: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#2c3e50",
  },
  item: {
    fontSize: 14,
    color: "#34495e",
    marginVertical: 5,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ecf0f1",
  },
  error: {
    color: "#e74c3c",
    marginVertical: 10,
  },
});
