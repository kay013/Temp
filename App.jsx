import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';

const App = () => {
  const [climateData, setClimateData] = useState([]);
  const [earthquakeData, setEarthquakeData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const climateResponse = await axios.get('http://localhost:3000/api/climate');
      setClimateData(climateResponse.data);

      const earthquakeResponse = await axios.get('http://localhost:3000/api/earthquakes');
      setEarthquakeData(earthquakeResponse.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Environmental Monitor</Text>

      <Text style={styles.sectionTitle}>Climate Data</Text>
      <FlatList
        data={climateData}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.location.city}: {item.temperature}°C, {item.weather}</Text>
          </View>
        )}
      />

      <Text style={styles.sectionTitle}>Earthquake Data</Text>
      <FlatList
        data={earthquakeData}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.location.place}: Magnitude {item.magnitude}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

export default App;