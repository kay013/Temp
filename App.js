import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot, orderBy, limit, query } from 'firebase/firestore';

import { firebaseConfig } from './firebaseConfig';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function App() {
  const [climateData, setClimateData] = useState([]);
  const [earthquakeData, setEarthquakeData] = useState([]);

  useEffect(() => {
    // Real-time listener for climate data
    const climateQuery = query(collection(db, 'climateData'), orderBy('timestamp', 'desc'), limit(100));
    const unsubscribeClimate = onSnapshot(climateQuery, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setClimateData(data);
    });

    // Real-time listener for earthquake data
    const earthquakeQuery = query(collection(db, 'earthquakeData'), orderBy('timestamp', 'desc'), limit(100));
    const unsubscribeEarthquake = onSnapshot(earthquakeQuery, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setEarthquakeData(data);
    });

    // Cleanup listeners on unmount
    return () => {
      unsubscribeClimate();
      unsubscribeEarthquake();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Environmental Monitor</Text>

      <Text style={styles.sectionTitle}>Climate Data</Text>
      <FlatList
        data={climateData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.location.city}: {item.temperature}°C, {item.weather}</Text>
          </View>
        )}
      />

      <Text style={styles.sectionTitle}>Earthquake Data</Text>
      <FlatList
        data={earthquakeData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.location.place}: Magnitude {item.magnitude}</Text>
          </View>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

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