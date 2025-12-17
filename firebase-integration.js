// Firebase Integration Module for Webaidea
import { 
    auth, 
    db, 
    signInWithGoogle, 
    logoutUser as firebaseLogout,
    onAuthStateChange,
    addProduct as firebaseAddProduct,
    getProducts as firebaseGetProducts,
    getProductsByMerchant as firebaseGetProductsByMerchant,
    updateProduct as firebaseUpdateProduct,
    deleteProduct as firebaseDeleteProduct,
    saveUserProfile,
    getUserProfile,
    getCurrentUser
} from './firebase.ts';

let currentFirebaseUser = null;
let firebaseProducts = [];
let userProfile = null;

// ========== INITIALIZE FIREBASE AUTH ==========
export function initializeFirebaseAuth() {
    console.log('🔐 Initializing Firebase Authentication...');
    
    onAuthStateChange(async (user) => {
        if (user) {
            console.log('✅ User logged in:', user.email);
            currentFirebaseUser = user;
            
            // Try to get user profile from Firestore
            userProfile = await getUserProfile(user.uid);
            
            // If no profile exists, create one
            if (!userProfile) {
                const profileData = {
                    displayName: user.displayName || 'User',
                    email: user.email,
                    photoURL: user.photoURL,
                    type: 'user'
                };
                
                try {
                    await saveUserProfile(profileData);
                    userProfile = profileData;
                    console.log('✅ User profile created in Firestore');
                } catch (error) {
                    console.error('❌ Error creating user profile:', error);
                }
            }
            
            // Update UI
            updateAuthUI(user);
            
            // Load user's products
            await loadUserProducts();
        } else {
            console.log('❌ User logged out');
            currentFirebaseUser = null;
            userProfile = null;
            updateAuthUI(null);
        }
    });
}

// ========== GOOGLE LOGIN ==========
export async function googleSignIn() {
    try {
        console.log('🚀 Starting Google Sign-In...');
        const user = await signInWithGoogle();
        console.log('✅ Successfully signed in with Google:', user.email);
        return user;
    } catch (error) {
        console.error('❌ Google Sign-In Error:', error);
        if (error.code === 'auth/popup-blocked') {
            alert('توقفت نافذة تسجيل الدخول. يرجى السماح بالنوافذ المنبثقة والمحاولة مجددا.');
        } else if (error.code === 'auth/cancelled-popup-request') {
            console.log('User cancelled the sign-in dialog');
        } else {
            alert('خطأ في تسجيل الدخول: ' + error.message);
        }
        throw error;
    }
}

// ========== LOGOUT ==========
export async function googleLogout() {
    try {
        console.log('👋 Logging out...');
        await firebaseLogout();
        console.log('✅ Successfully logged out');
    } catch (error) {
        console.error('❌ Logout Error:', error);
        throw error;
    }
}

// ========== GET CURRENT USER ==========
export function getCurrentFirebaseUser() {
    return currentFirebaseUser;
}

// ========== GET USER PROFILE ==========
export function getUserProfileData() {
    return userProfile;
}

// ========== UPDATE AUTH UI ==========
function updateAuthUI(user) {
    const loginBtn = document.querySelector('.login-btn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const userAvatarDisplay = document.getElementById('userAvatarDisplay');
    
    if (user) {
        // Hide login button, show logout button
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'flex';
        
        // Display user name
        if (userNameDisplay) {
            userNameDisplay.innerHTML = `<i class="fas fa-user"></i> ${user.displayName || user.email}`;
        }
        
        // Display user avatar
        if (userAvatarDisplay && user.photoURL) {
            userAvatarDisplay.innerHTML = `<img src="${user.photoURL}" alt="avatar" style="width: 40px; height: 40px; border-radius: 50%;">`;
        }
    } else {
        // Show login button, hide logout button
        if (loginBtn) loginBtn.style.display = 'flex';
        if (logoutBtn) logoutBtn.style.display = 'none';
        
        // Clear user display
        if (userNameDisplay) userNameDisplay.innerHTML = '';
        if (userAvatarDisplay) userAvatarDisplay.innerHTML = '';
    }
}

// ========== PRODUCT MANAGEMENT ==========

// Add Product to Firebase
export async function addNewProduct(productData) {
    try {
        if (!currentFirebaseUser) {
            throw new Error('User must be logged in to add products');
        }
        
        const product = {
            ...productData,
            merchantId: currentFirebaseUser.uid,
            merchantEmail: currentFirebaseUser.email,
            merchantName: currentFirebaseUser.displayName
        };
        
        console.log('📦 Adding product to Firebase:', product);
        const productId = await firebaseAddProduct(product);
        console.log('✅ Product added with ID:', productId);
        
        return productId;
    } catch (error) {
        console.error('❌ Error adding product:', error);
        throw error;
    }
}

// Get All Products from Firebase
export async function loadAllProducts() {
    try {
        console.log('📥 Loading all products from Firebase...');
        firebaseProducts = await firebaseGetProducts();
        console.log(`✅ Loaded ${firebaseProducts.length} products`);
        return firebaseProducts;
    } catch (error) {
        console.error('❌ Error loading products:', error);
        // Return cached products if Firebase fails
        return firebaseProducts;
    }
}

// Get User's Products
export async function loadUserProducts() {
    try {
        if (!currentFirebaseUser) {
            console.log('⚠️ No user logged in');
            return [];
        }
        
        console.log('📥 Loading user products...');
        const userProducts = await firebaseGetProductsByMerchant(currentFirebaseUser.uid);
        console.log(`✅ Loaded ${userProducts.length} user products`);
        
        return userProducts;
    } catch (error) {
        console.error('❌ Error loading user products:', error);
        return [];
    }
}

// Update Product
export async function updateProductData(productId, updatedData) {
    try {
        console.log('🔄 Updating product:', productId, updatedData);
        await firebaseUpdateProduct(productId, updatedData);
        console.log('✅ Product updated successfully');
    } catch (error) {
        console.error('❌ Error updating product:', error);
        throw error;
    }
}

// Delete Product
export async function deleteProductData(productId) {
    try {
        console.log('🗑️ Deleting product:', productId);
        await firebaseDeleteProduct(productId);
        console.log('✅ Product deleted successfully');
    } catch (error) {
        console.error('❌ Error deleting product:', error);
        throw error;
    }
}

// ========== GET CACHED PRODUCTS ==========
export function getCachedProducts() {
    return firebaseProducts;
}

// ========== INITIALIZE ON PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔄 Initializing Firebase Integration on page load...');
    initializeFirebaseAuth();
});
