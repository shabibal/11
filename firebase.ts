// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where, DocumentData, QueryConstraint } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAlYtalnrVwG_X8EEglCYWRjSQA7JcRh6s",
  authDomain: "webiadea.firebaseapp.com",
  projectId: "webiadea",
  storageBucket: "webiadea.firebasestorage.app",
  messagingSenderId: "148176964372",
  appId: "1:148176964372:web:b860f5da49910326019001",
  measurementId: "G-1ERTRJ7GNN",
  clientId: "148176964372-7qito7mlf949mev8q2bokth44bio1c4v.apps.googleusercontent.com"  // ← ADD HERE
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore
export const db = getFirestore(app);

// Google Sign-In Function
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    throw error;
  }
}

// Sign Out Function
export async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout Error:", error);
    throw error;
  }
}

// Monitor Auth State
export function onAuthStateChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// ===== PRODUCT MANAGEMENT =====
// Add Product to Firestore
export async function addProduct(productData: DocumentData) {
  try {
    const docRef = await addDoc(collection(db, "products"), {
      ...productData,
      createdAt: new Date(),
      createdBy: auth.currentUser?.uid,
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
}

// Get All Products from Firestore
export async function getProducts() {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));
    const products: DocumentData[] = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error("Error getting products:", error);
    throw error;
  }
}

// Get Products by Merchant
export async function getProductsByMerchant(merchantId: string) {
  try {
    const q = query(collection(db, "products"), where("createdBy", "==", merchantId));
    const querySnapshot = await getDocs(q);
    const products: DocumentData[] = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error("Error getting merchant products:", error);
    throw error;
  }
}

// Update Product
export async function updateProduct(productId: string, updatedData: DocumentData) {
  try {
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, {
      ...updatedData,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
}

// Delete Product
export async function deleteProduct(productId: string) {
  try {
    await deleteDoc(doc(db, "products", productId));
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
}

// ===== USER MANAGEMENT =====
// Save User Profile
export async function saveUserProfile(userData: DocumentData) {
  try {
    const docRef = await addDoc(collection(db, "users"), {
      ...userData,
      uid: auth.currentUser?.uid,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving user profile:", error);
    throw error;
  }
}

// Get User Profile
export async function getUserProfile(uid: string) {
  try {
    const q = query(collection(db, "users"), where("uid", "==", uid));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.docs.length > 0) {
      return { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };
    }
    return null;
  } catch (error) {
    console.error("Error getting user profile:", error);
    throw error;
  }
}

// Get Current Auth User
export function getCurrentUser() {
  return auth.currentUser;
}