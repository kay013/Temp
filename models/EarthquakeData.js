const { db } = require('../firebase');

class EarthquakeData {
  constructor(data) {
    this.magnitude = data.magnitude;
    this.location = data.location;
    this.depth = data.depth;
    this.timestamp = data.timestamp;
    this.url = data.url;
    this.fetchedAt = data.fetchedAt || new Date();
  }

  async save() {
    const docRef = await db.collection('earthquakeData').add({
      magnitude: this.magnitude,
      location: this.location,
      depth: this.depth,
      timestamp: this.timestamp,
      url: this.url,
      fetchedAt: this.fetchedAt
    });
    return docRef.id;
  }

  static async find(query = {}) {
    let collectionRef = db.collection('earthquakeData');

    if (query.limit) {
      collectionRef = collectionRef.limit(query.limit);
    }

    const snapshot = await collectionRef.orderBy('timestamp', 'desc').get();
    return snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
  }
}

module.exports = EarthquakeData;