export const categories = [
  "Electronics", "Home Appliances", "Fashion", "Fitness", "Computers", "Others"
];

const dummyProducts = [];

import { db } from '../firebase.js';
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

let liveProducts = [...dummyProducts];

export function subscribeToProducts(callback) {
  // Pull live data from Firestore directly
  return onSnapshot(collection(db, "products"), (snapshot) => {
    let cloudProducts = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
    // Merge cloud products with dummy products, or override if cloud isn't empty!
    // Using dummyProducts as fallback if empty cloud
    liveProducts = cloudProducts.length > 0 ? cloudProducts : dummyProducts;
    callback([...liveProducts]);
  }, error => {
    console.error("Firestore Listen Error:", error);
    callback([...liveProducts]);
  });
}

export function getProducts() {
  return liveProducts;
}

export function getTopPicks() {
  return liveProducts.filter(p => p.rating >= 4.5).slice(0, 4);
}

export function getDeals(limit = null) {
  const oneDay = 24 * 60 * 60 * 1000;
  const result = liveProducts.filter(p => {
    if (!p.deal) return false;
    if (p.dealCreatedAt) {
      return (Date.now() - p.dealCreatedAt) < oneDay;
    }
    return true; // Show legacy deals that don't have a timestamp yet
  });
  return limit ? result.slice(0, limit) : result;
}

export function getProductById(id) {
  return liveProducts.find(p => String(p.id) === String(id));
}
