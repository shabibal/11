// ========== AUTHENTICATION FUNCTIONS ==========

// Open Auth Modal
function openAuthModal() {
    document.getElementById('authModal').style.display = 'block';
    document.getElementById('signUpModal').style.display = 'none';
}

// Close Auth Modal
function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

// Open Sign Up Modal
function openSignUpModal() {
    document.getElementById('signUpModal').style.display = 'block';
    document.getElementById('authModal').style.display = 'none';
}

// Close Sign Up Modal
function closeSignUpModal() {
    document.getElementById('signUpModal').style.display = 'none';
}

// Switch to Sign Up
function switchToSignUp() {
    closeAuthModal();
    openSignUpModal();
}

// Switch to Login
function switchToLogin() {
    closeSignUpModal();
    openAuthModal();
}

// Handle Google Sign In
async function handleGoogleSignIn() {
    try {
        // Import from firebase-integration.js
        const { googleSignIn } = await import('./firebase-integration.js');
        const user = await googleSignIn();
        
        console.log('✅ Signed in successfully:', user.email);
        
        // Close modals
        closeAuthModal();
        closeSignUpModal();
        
        // Show success message
        showNotification('✅ تم تسجيل الدخول بنجاح!', 'success');
        
        // Update UI
        updateAuthUI(user);
        
    } catch (error) {
        console.error('❌ Sign in failed:', error);
        showNotification('❌ فشل تسجيل الدخول. حاول مرة أخرى.', 'error');
    }
}

// Handle Manual Login
async function handleManualLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        // TODO: Implement Firebase email/password authentication
        console.log('Logging in with:', email);
        showNotification('⚠️ تسجيل الدخول عبر البريد قريباً!', 'info');
    } catch (error) {
        showNotification('❌ ' + error.message, 'error');
    }
}

// Handle Manual Sign Up
async function handleManualSignUp(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('❌ كلمات المرور غير متطابقة!', 'error');
        return;
    }
    
    try {
        // TODO: Implement Firebase email/password authentication
        console.log('Signing up with:', email);
        showNotification('⚠️ إنشاء حساب عبر البريد قريباً!', 'info');
    } catch (error) {
        showNotification('❌ ' + error.message, 'error');
    }
}

// Handle Logout
async function handleLogout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        try {
            const { googleLogout } = await import('./firebase-integration.js');
            await googleLogout();
            
            console.log('✅ Logged out successfully');
            showNotification('✅ تم تسجيل الخروج بنجاح!', 'success');
            
            // Close user profile
            closeUserProfile();
            
            // Update UI
            updateAuthUI(null);
            
        } catch (error) {
            console.error('❌ Logout failed:', error);
            showNotification('❌ فشل تسجيل الخروج.', 'error');
        }
    }
}

// Update Auth UI
function updateAuthUI(user) {
    const loginBtn = document.querySelector('.login-btn');
    const userDisplay = document.getElementById('userNameDisplay') || createUserDisplay();
    
    if (user) {
        // Hide login button
        if (loginBtn) loginBtn.style.display = 'none';
        
        // Show user display with avatar
        userDisplay.innerHTML = `
            <div onclick="toggleUserProfile()" style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
                ${user.photoURL ? `<img src="${user.photoURL}" alt="avatar" style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover;">` : `<i class="fas fa-user-circle" style="font-size: 30px;"></i>`}
                <span>${user.displayName || user.email}</span>
            </div>
        `;
        
        // Update profile sidebar
        updateProfileSidebar(user);
        
    } else {
        // Show login button
        if (loginBtn) loginBtn.style.display = 'flex';
        
        // Clear user display
        userDisplay.innerHTML = '';
    }
}

// Create User Display Element
function createUserDisplay() {
    let userDisplay = document.getElementById('userNameDisplay');
    if (!userDisplay) {
        userDisplay = document.createElement('div');
        userDisplay.id = 'userNameDisplay';
        userDisplay.style.display = 'flex';
        userDisplay.style.alignItems = 'center';
        userDisplay.style.gap = '10px';
        
        const nav = document.querySelector('.nav-links');
        if (nav) {
            nav.appendChild(userDisplay);
        }
    }
    return userDisplay;
}

// Toggle User Profile Sidebar
function toggleUserProfile() {
    const sidebar = document.getElementById('userProfileSidebar');
    sidebar.classList.toggle('active');
}

// Close User Profile
function closeUserProfile() {
    const sidebar = document.getElementById('userProfileSidebar');
    sidebar.classList.remove('active');
}

// Update Profile Sidebar
async function updateProfileSidebar(user) {
    try {
        const { getUserProfileData } = await import('./firebase-integration.js');
        const profile = getUserProfileData();
        
        document.getElementById('profileName').textContent = user.displayName || 'المستخدم';
        document.getElementById('profileEmail').textContent = user.email;
        
        if (user.photoURL) {
            document.getElementById('profileAvatar').src = user.photoURL;
        }
        
    } catch (error) {
        console.error('Error updating profile:', error);
    }
}

// ========== PRODUCT MANAGEMENT ==========

// Open Product Modal
function openProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('productForm');
    const title = document.getElementById('productModalTitle');
    
    if (productId) {
        title.innerHTML = '<i class="fas fa-edit"></i> تعديل المنتج';
        // TODO: Load product data and populate form
    } else {
        title.innerHTML = '<i class="fas fa-plus-circle"></i> إضافة منتج جديد';
        form.reset();
    }
    
    modal.style.display = 'block';
}

// Close Product Modal
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Handle Product Submit
async function handleProductSubmit(event) {
    event.preventDefault();
    
    const { getCurrentFirebaseUser, addNewProduct } = await import('./firebase-integration.js');
    const user = getCurrentFirebaseUser();
    
    if (!user) {
        showNotification('❌ يجب تسجيل الدخول أولاً!', 'error');
        openAuthModal();
        return;
    }
    
    const formData = new FormData(document.getElementById('productForm'));
    
    try {
        // Show loading state
        const submitBtn = event.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
        submitBtn.disabled = true;
        
        const productData = {
            title: formData.get('title'),
            description: formData.get('description'),
            price: parseFloat(formData.get('price')),
            category: formData.get('category'),
            featured: formData.get('featured') ? true : false,
            imageUrl: formData.get('imageUrl'),
            createdAt: new Date().toISOString()
        };
        
        // Handle image file if provided
        const imageFile = formData.get('image');
        if (imageFile && imageFile.size > 0) {
            // TODO: Upload image to Firebase Storage
            console.log('Image upload feature coming soon');
        }
        
        // Add product to Firebase
        const productId = await addNewProduct(productData);
        
        console.log('✅ Product added successfully:', productId);
        
        // Reset form and close modal
        document.getElementById('productForm').reset();
        closeProductModal();
        
        // Show success message
        showNotification('✅ تم إضافة المنتج بنجاح!', 'success');
        
        // Reload products
        await loadAndDisplayProducts();
        
    } catch (error) {
        console.error('❌ Error adding product:', error);
        showNotification('❌ خطأ في إضافة المنتج: ' + error.message, 'error');
    } finally {
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Load and Display Products
async function loadAndDisplayProducts() {
    try {
        const { loadAllProducts } = await import('./firebase-integration.js');
        const products = await loadAllProducts();
        
        displayProducts(products);
        
    } catch (error) {
        console.error('❌ Error loading products:', error);
        showNotification('❌ خطأ في تحميل المنتجات', 'error');
    }
}

// Display Products
function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    if (!products || products.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-box-open" style="font-size: 4rem; margin-bottom: 1rem; color: #ccc;"></i>
                <h3>لا توجد منتجات حالياً</h3>
                <p>كن أول من يعرض منتجاتك على المنصة!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    
    products.forEach(product => {
        const card = createProductCard(product);
        container.appendChild(card);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const imageUrl = product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image';
    const merchantName = product.merchantName || 'تاجر';
    const date = new Date(product.createdAt).toLocaleDateString('ar-SA');
    
    card.innerHTML = `
        <div class="product-image">
            ${product.featured ? '<div class="special-badge"><i class="fas fa-crown"></i> مميز</div>' : ''}
            <img src="${imageUrl}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Error'">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description?.substring(0, 80)}${product.description?.length > 80 ? '...' : ''}</p>
            <div class="product-meta">
                <div>
                    <div class="product-price">${product.price} ريال</div>
                    <div class="product-merchant">
                        <i class="fas fa-user"></i> ${merchantName}
                    </div>
                </div>
                <div class="product-date">
                    <i class="fas fa-calendar"></i> ${date}
                </div>
            </div>
            <button class="view-btn" onclick="showProductDetail('${product.id}')">
                <i class="fas fa-eye"></i> عرض التفاصيل
            </button>
        </div>
    `;
    
    return card;
}

// Show Product Detail
function showProductDetail(productId) {
    // TODO: Implement product detail view
    alert('تفاصيل المنتج قريباً - ' + productId);
}

// Show User Dashboard
function showUserDashboard() {
    closeUserProfile();
    // TODO: Implement user dashboard
    alert('لوحة التحكم قريباً');
}

// Show My Products
async function showMyProducts() {
    try {
        const { getCurrentFirebaseUser, loadUserProducts } = await import('./firebase-integration.js');
        const user = getCurrentFirebaseUser();
        
        if (!user) {
            showNotification('❌ يجب تسجيل الدخول أولاً!', 'error');
            return;
        }
        
        closeUserProfile();
        
        const products = await loadUserProducts();
        displayProducts(products);
        
        // Scroll to products section
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error loading user products:', error);
        showNotification('❌ خطأ في تحميل منتجاتك', 'error');
    }
}

// Show Settings
function showSettings() {
    closeUserProfile();
    // TODO: Implement settings page
    alert('الإعدادات قريباً');
}

// ========== UTILITY FUNCTIONS ==========

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    
    const colors = {
        'success': '#2e7d32',
        'error': '#c62828',
        'info': '#1976d2',
        'warning': '#ffb300'
    };
    
    notification.style.backgroundColor = colors[type] || colors['info'];
    notification.style.color = 'white';
    notification.innerHTML = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .product-card {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        transition: all 0.3s ease;
        position: relative;
    }
    
    .product-card:hover {
        box-shadow: 0 8px 24px rgba(0,0,0,0.12);
        transform: translateY(-5px);
    }
    
    .product-image {
        width: 100%;
        height: 200px;
        overflow: hidden;
        background: #f0f0f0;
        position: relative;
    }
    
    .product-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
    }
    
    .product-card:hover .product-image img {
        transform: scale(1.05);
    }
    
    .special-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #ffb300;
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 5px;
    }
    
    .product-info {
        padding: 15px;
    }
    
    .product-title {
        margin: 0 0 10px 0;
        font-size: 16px;
        font-weight: bold;
        color: #333;
    }
    
    .product-description {
        margin: 0 0 10px 0;
        font-size: 13px;
        color: #666;
        line-height: 1.4;
    }
    
    .product-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        font-size: 12px;
        color: #666;
    }
    
    .product-price {
        font-size: 18px;
        font-weight: bold;
        color: #4361ee;
    }
    
    .product-merchant {
        font-size: 12px;
        color: #999;
    }
    
    .view-btn {
        width: 100%;
        padding: 10px;
        background: #4361ee;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s;
    }
    
    .view-btn:hover {
        background: #3a0ca3;
        transform: translateY(-2px);
    }
`;

document.head.appendChild(style);

// ========== INITIALIZE ON PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Initializing Webaidea Platform...');
    
    // Load and display products
    await loadAndDisplayProducts();
    
    // Close modals when clicking outside
    window.onclick = function(event) {
        const authModal = document.getElementById('authModal');
        const signUpModal = document.getElementById('signUpModal');
        const productModal = document.getElementById('productModal');
        
        if (event.target === authModal) {
            authModal.style.display = 'none';
        }
        if (event.target === signUpModal) {
            signUpModal.style.display = 'none';
        }
        if (event.target === productModal) {
            productModal.style.display = 'none';
        }
    };
});
