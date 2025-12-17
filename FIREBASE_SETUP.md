# Webaidea - Firebase Integration Setup Guide

## Overview
This project has been enhanced with:
- **Google Authentication** - Sign in with Google account
- **Firestore Database** - Save and manage products and user data
- **Real-time Synchronization** - Data syncs automatically between local and cloud

## Files Added/Modified

### New Files:
1. **firebase.ts** - Firebase configuration and API functions
2. **firebase-integration.js** - Integration module for authentication and data management
3. **auth-components.html** - HTML components for authentication UI and product modals
4. **auth-handler.js** - JavaScript handlers for authentication and product management

### Modified Files:
- **index.html** - Include the new components and scripts
- **style.css** - Already includes styling for the new components

---

## Setup Instructions

### 1. Enable Google Sign-In in Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project "webiadea"
3. Go to **Authentication** → **Sign-in method** → **Google**
4. Enable Google Sign-In
5. Add your domain to the authorized domains

### 2. Add Authorized Domains

In Firebase Console → Authentication → Settings:
- Add `localhost:3000` (for development)
- Add your website domain (for production)

### 3. Update index.html

Add these lines in the `<head>` section:

```html
<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js"></script>

<!-- Google Sign-In -->
<script src="https://accounts.google.com/gsi/client" async defer></script>
```

Add these lines before `</body>`:

```html
<!-- Include auth components -->
<div id="authModalsContainer"></div>
<script src="auth-components.html" type="text/html"></script>

<!-- Firebase Integration -->
<script type="module" src="firebase.ts"></script>
<script type="module" src="firebase-integration.js"></script>
<script type="module" src="auth-handler.js"></script>
```

### 4. Build TypeScript

If you're using TypeScript for firebase.ts, compile it:

```bash
# Install TypeScript if needed
npm install -g typescript

# Compile
tsc firebase.ts --target ES2020 --module ES2020
```

Or convert firebase.ts to firebase.js (JavaScript) if you prefer not to use TypeScript.

---

## Key Features

### Google Login
```javascript
// User clicks "تسجيل الدخول عبر Google"
// → handleGoogleSignIn() is called
// → User sees Google sign-in dialog
// → User data is saved to Firestore
// → UI updates with user info and logout button
```

### Add Products
```javascript
// User clicks "إضافة منتج جديد"
// → Product form modal opens
// → User fills in: title, description, price, category, image
// → User clicks "حفظ المنتج"
// → Product is saved to Firestore with user ID
// → Product appears on the marketplace immediately
```

### Data Persistence
- All products and user profiles are saved to **Firestore**
- Local browser cache keeps data if offline
- Automatic sync when user comes back online
- User authentication persists across sessions

---

## Database Structure

### Firestore Collections

#### `users` Collection
```json
{
  "uid": "user_id_from_firebase",
  "displayName": "User Name",
  "email": "user@example.com",
  "photoURL": "https://...",
  "type": "user",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### `products` Collection
```json
{
  "title": "Product Title",
  "description": "Product description...",
  "price": 99.99,
  "category": "electronics",
  "imageUrl": "https://...",
  "featured": false,
  "merchantId": "user_id",
  "merchantName": "Merchant Name",
  "merchantEmail": "merchant@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

## Security Rules

Set up Firestore Security Rules for data protection:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own profile
    match /users/{userId} {
      allow read: if request.auth.uid != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Products: anyone can read, only owner can write
    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth.uid != null;
      allow update, delete: if request.auth.uid == resource.data.createdBy;
    }
  }
}
```

---

## Testing

### Test Google Sign-In Locally:
1. Start a local server: `python -m http.server 3000`
2. Go to `http://localhost:3000`
3. Click "تسجيل الدخول"
4. Click Google sign-in button
5. You should see Google sign-in dialog

### Test Product Addition:
1. Sign in with Google
2. Click "إضافة منتج جديد" in the user menu
3. Fill in product details
4. Click "حفظ المنتج"
5. Product should appear on marketplace immediately

---

## API Functions Available

### Authentication
```javascript
// Sign in with Google
await googleSignIn()

// Sign out
await googleLogout()

// Get current user
getCurrentFirebaseUser()

// Get user profile
getUserProfileData()
```

### Products
```javascript
// Add new product
await addNewProduct(productData)

// Load all products
await loadAllProducts()

// Load user's products
await loadUserProducts()

// Update product
await updateProductData(productId, updatedData)

// Delete product
await deleteProductData(productId)
```

---

## Troubleshooting

### Issue: Google Sign-In button not working
- Check Firebase credentials in firebase.ts
- Verify domain is authorized in Firebase Console
- Check browser console for error messages

### Issue: Products not saving
- Verify Firestore database exists in Firebase Console
- Check Security Rules allow writes for authenticated users
- Check browser console for error messages

### Issue: Data not persisting
- Check Firestore database has data (visit Firebase Console)
- Verify user is logged in before adding products
- Check browser localStorage is not full

---

## Next Steps

1. **Enable Email Authentication** - Add email/password login option
2. **Image Upload** - Store product images in Firebase Storage
3. **Cart & Checkout** - Add shopping cart functionality
4. **Payment Integration** - Add payment processing (Stripe, PayPal)
5. **Admin Dashboard** - Add analytics and product management tools
6. **Mobile App** - Convert to React Native app

---

## Support

For Firebase documentation:
- [Firebase Auth Docs](https://firebase.google.com/docs/auth)
- [Firestore Docs](https://firebase.google.com/docs/firestore)
- [Firebase Console](https://console.firebase.google.com/)

---

## License

This project is open source and available under the MIT License.
