// ============================================
// FIREBASE INTEGRATION - CODE EXAMPLES
// ============================================

// ============================================
// EXAMPLE 1: Initialize Firebase in your HTML
// ============================================

// In your index.html <head>:
/*
<script src="https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js"></script>
*/

// In your index.html before </body>:
/*
<script type="module" src="firebase.ts"></script>
<script type="module" src="firebase-integration.js"></script>
<script type="module" src="auth-handler.js"></script>
*/

// ============================================
// EXAMPLE 2: Google Sign-In
// ============================================

// HTML Button:
/*
<button onclick="handleGoogleSignIn()">
    <i class="fas fa-google"></i> Sign in with Google
</button>
*/

// JavaScript:
/*
async function handleGoogleSignIn() {
    try {
        const { googleSignIn } = await import('./firebase-integration.js');
        const user = await googleSignIn();
        console.log('User signed in:', user.email);
    } catch (error) {
        console.error('Sign in failed:', error);
    }
}
*/

// ============================================
// EXAMPLE 3: Add a Product
// ============================================

// HTML Form:
/*
<form onsubmit="handleAddProduct(event)">
    <input type="text" id="title" placeholder="Product Title" required>
    <textarea id="description" placeholder="Description" required></textarea>
    <input type="number" id="price" placeholder="Price" required>
    <input type="url" id="imageUrl" placeholder="Image URL">
    <button type="submit">Add Product</button>
</form>
*/

// JavaScript Function:
/*
async function handleAddProduct(event) {
    event.preventDefault();
    
    const { getCurrentFirebaseUser, addNewProduct } = 
        await import('./firebase-integration.js');
    
    const user = getCurrentFirebaseUser();
    if (!user) {
        alert('Please sign in first');
        return;
    }
    
    const product = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        price: parseFloat(document.getElementById('price').value),
        imageUrl: document.getElementById('imageUrl').value,
        category: 'general'
    };
    
    try {
        const productId = await addNewProduct(product);
        console.log('Product added:', productId);
        alert('Product added successfully!');
        event.target.reset();
    } catch (error) {
        alert('Error: ' + error.message);
    }
}
*/

// ============================================
// EXAMPLE 4: Display All Products
// ============================================

// HTML Container:
/*
<div id="productsContainer" class="products-grid">
    <!-- Products will be loaded here -->
</div>
*/

// CSS Grid:
/*
.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
    padding: 20px;
}
*/

// JavaScript Function:
/*
async function loadProducts() {
    const { loadAllProducts } = await import('./firebase-integration.js');
    
    try {
        const products = await loadAllProducts();
        displayProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    
    if (!products || products.length === 0) {
        container.innerHTML = '<p>No products available</p>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.imageUrl || 'placeholder.jpg'}" 
                 alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <p class="price">$${product.price}</p>
            <button onclick="viewProduct('${product.id}')">
                View Details
            </button>
        </div>
    `).join('');
}
*/

// ============================================
// EXAMPLE 5: Get Current User Info
// ============================================

/*
async function displayUserInfo() {
    const { getCurrentFirebaseUser, getUserProfileData } = 
        await import('./firebase-integration.js');
    
    const user = getCurrentFirebaseUser();
    const profile = getUserProfileData();
    
    if (user) {
        console.log('User Email:', user.email);
        console.log('User Name:', user.displayName);
        console.log('User Avatar:', user.photoURL);
        console.log('User Profile:', profile);
    } else {
        console.log('No user logged in');
    }
}
*/

// ============================================
// EXAMPLE 6: Sign Out User
// ============================================

/*
async function signOutUser() {
    const { googleLogout } = await import('./firebase-integration.js');
    
    try {
        await googleLogout();
        console.log('User signed out');
    } catch (error) {
        console.error('Sign out failed:', error);
    }
}
*/

// ============================================
// EXAMPLE 7: Get User's Products
// ============================================

/*
async function loadMyProducts() {
    const { getCurrentFirebaseUser, loadUserProducts } = 
        await import('./firebase-integration.js');
    
    const user = getCurrentFirebaseUser();
    if (!user) {
        alert('Please sign in first');
        return;
    }
    
    try {
        const userProducts = await loadUserProducts();
        console.log('My products:', userProducts);
        
        // Display only user's products
        displayProducts(userProducts);
    } catch (error) {
        console.error('Error loading user products:', error);
    }
}
*/

// ============================================
// EXAMPLE 8: Update a Product
// ============================================

/*
async function updateProduct(productId, updatedData) {
    const { updateProductData, getCurrentFirebaseUser } = 
        await import('./firebase-integration.js');
    
    const user = getCurrentFirebaseUser();
    if (!user) {
        alert('Please sign in first');
        return;
    }
    
    try {
        await updateProductData(productId, {
            title: 'New Title',
            price: 99.99,
            description: 'New description'
        });
        console.log('Product updated');
    } catch (error) {
        console.error('Update failed:', error);
    }
}
*/

// ============================================
// EXAMPLE 9: Delete a Product
// ============================================

/*
async function deleteProduct(productId) {
    const { deleteProductData, getCurrentFirebaseUser } = 
        await import('./firebase-integration.js');
    
    const user = getCurrentFirebaseUser();
    if (!user) {
        alert('Please sign in first');
        return;
    }
    
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    try {
        await deleteProductData(productId);
        console.log('Product deleted');
    } catch (error) {
        console.error('Delete failed:', error);
    }
}
*/

// ============================================
// EXAMPLE 10: Listen for Auth State Changes
// ============================================

/*
// This runs automatically in firebase-integration.js
import { onAuthStateChange } from './firebase.ts';

onAuthStateChange((user) => {
    if (user) {
        console.log('User logged in:', user.email);
        // Update UI for logged-in user
        updateLoggedInUI();
    } else {
        console.log('User logged out');
        // Update UI for logged-out user
        updateLoggedOutUI();
    }
});

function updateLoggedInUI() {
    // Show logout button
    document.getElementById('logoutBtn').style.display = 'block';
    // Hide login button
    document.getElementById('loginBtn').style.display = 'none';
}

function updateLoggedOutUI() {
    // Hide logout button
    document.getElementById('logoutBtn').style.display = 'none';
    // Show login button
    document.getElementById('loginBtn').style.display = 'block';
}
*/

// ============================================
// EXAMPLE 11: Complete Product Management Page
// ============================================

/*
async function initProductPage() {
    const { getCurrentFirebaseUser, loadAllProducts, addNewProduct } = 
        await import('./firebase-integration.js');
    
    // Check if user is logged in
    const user = getCurrentFirebaseUser();
    const addBtn = document.getElementById('addProductBtn');
    
    if (user) {
        // User is logged in - show add button
        addBtn.style.display = 'block';
        addBtn.onclick = openAddProductForm;
    } else {
        // User not logged in - hide add button
        addBtn.style.display = 'none';
    }
    
    // Load and display all products
    const products = await loadAllProducts();
    displayProducts(products);
}

// Run when page loads
document.addEventListener('DOMContentLoaded', initProductPage);
*/

// ============================================
// EXAMPLE 12: Custom Notification System
// ============================================

/*
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Usage:
// showNotification('Product added successfully!', 'success');
// showNotification('Error adding product', 'error');
*/

// ============================================
// EXAMPLE 13: Form Validation
// ============================================

/*
function validateProductForm(data) {
    const errors = [];
    
    if (!data.title || data.title.trim().length === 0) {
        errors.push('Title is required');
    }
    
    if (!data.description || data.description.trim().length === 0) {
        errors.push('Description is required');
    }
    
    if (!data.price || parseFloat(data.price) <= 0) {
        errors.push('Price must be greater than 0');
    }
    
    if (data.imageUrl && !isValidUrl(data.imageUrl)) {
        errors.push('Invalid image URL');
    }
    
    return errors;
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Usage:
/*
const errors = validateProductForm(productData);
if (errors.length > 0) {
    alert('Errors:\\n' + errors.join('\\n'));
    return;
}
*/

// ============================================
// EXAMPLE 14: Firestore Security Rules
// ============================================

/*
// Go to Firestore in Firebase Console → Rules

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own profile
    match /users/{userId} {
      allow read: if request.auth.uid != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Anyone can read products
    match /products/{productId} {
      allow read: if true;
      // Only authenticated users can create
      allow create: if request.auth.uid != null;
      // Only product owner can update/delete
      allow update, delete: if request.auth.uid == resource.data.createdBy;
    }
  }
}
*/

// ============================================
// EXAMPLE 15: Testing with Console
// ============================================

/*
// Test in browser console:

// 1. Check if Firebase is loaded
firebase

// 2. Check current user
firebase.auth().currentUser

// 3. Sign out
firebase.auth().signOut()

// 4. Get all products
db.collection('products').get().then(snap => {
    snap.forEach(doc => console.log(doc.data()))
})

// 5. Get user's products
db.collection('products')
    .where('createdBy', '==', firebase.auth().currentUser.uid)
    .get()
    .then(snap => {
        snap.forEach(doc => console.log(doc.data()))
    })
*/

// ============================================
// PRODUCTION CHECKLIST
// ============================================

/*
✓ Update firebase.ts with production credentials
✓ Set Firestore security rules (see Example 14)
✓ Enable Google Sign-In in Firebase Console
✓ Add domain to authorized domains
✓ Test on localhost first
✓ Deploy to hosting
✓ Test on production domain
✓ Monitor Firebase Console for errors
✓ Set up error logging/monitoring
✓ Enable HTTPS on production
✓ Implement CSRF protection
✓ Add rate limiting
✓ Regular backups of Firestore
*/

// ============================================
// COMMON ISSUES & SOLUTIONS
// ============================================

/*
ISSUE: "Cannot find module 'firebase/app'"
SOLUTION: Make sure firebase.ts has the correct exports
         Check that Firebase SDKs are loaded in HTML

ISSUE: "Access denied" error when saving products
SOLUTION: Check Firestore Security Rules
         Verify user is authenticated
         Check createdBy field in product data

ISSUE: Products not showing after adding
SOLUTION: Check browser console for errors
         Verify product was saved in Firestore
         Check if loadAllProducts() is called
         Ensure productsContainer element exists

ISSUE: Google Sign-In button not working
SOLUTION: Check domain is authorized in Firebase Console
         Verify Google OAuth credentials
         Check browser console for error messages
         Enable cookies in browser

ISSUE: User not staying logged in after refresh
SOLUTION: This is normal - Firebase auth uses sessions
         User data is saved, just re-authenticates
         No need to manually persist auth state
*/
