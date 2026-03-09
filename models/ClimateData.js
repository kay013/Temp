const { db } = require('../firebase');

class ClimateData {
  constructor(data) {
    this.location = data.location;
    this.temperature = data.temperature;
    this.humidity = data.humidity;
    this.pressure = data.pressure;
    this.weather = data.weather;
    this.timestamp = data.timestamp || new Date();
  }

  async save() {
    const docRef = await db.collection('climateData').add({
      location: this.location,
      temperature: this.temperature,
      humidity: this.humidity,
      pressure: this.pressure,
      weather: this.weather,
      timestamp: this.timestamp
    });
    return docRef.id;
  }

  static async find(query = {}) {
    let collectionRef = db.collection('climateData');

    if (query.limit) {
      collectionRef = collectionRef.limit(query.limit);
    }

    const snapshot = await collectionRef.orderBy('timestamp', 'desc').get();
    return snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
  }
}

module.exports = ClimateData;