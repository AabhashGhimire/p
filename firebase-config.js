// Firebase Configuration - Production Ready
// Replace with your own Firebase project config from Firebase Console

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getDatabase, ref, set, push, onValue, update, get, remove, onDisconnect } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAopdBP1iK8oo9Cf3kOlGExQdf-vKJIGXI",
    authDomain: "cafe-cdb7c.firebaseapp.com",
    databaseURL: "https://cafe-cdb7c-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "cafe-cdb7c",
    storageBucket: "cafe-cdb7c.firebasestorage.app",
    messagingSenderId: "841540384612",
    appId: "1:841540384612:web:e74574ea439c3796886c71",
    measurementId: "G-HY8HFQ1XD0"
};

// Initialize Firebase
let app;
let db;
let auth;
let isOnline = true;

try {
    app = initializeApp(firebaseConfig);
    db = getDatabase(app);
    auth = getAuth(app);
    console.log('✅ Firebase initialized successfully');
} catch (error) {
    console.error('❌ Firebase initialization failed:', error);
    showConnectionError();
}

// Connection state monitoring
function monitorConnection() {
    const connectedRef = ref(db, '.info/connected');
    onValue(connectedRef, (snap) => {
        isOnline = snap.val();
        if (isOnline) {
            console.log('🟢 Online');
            hideConnectionError();
        } else {
            console.log('🔴 Offline');
            showConnectionError('You are offline. Some features may not work.');
        }
    });
}

function showConnectionError(message = 'Connection error. Please check your internet.') {
    let errorDiv = document.getElementById('connection-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.id = 'connection-error';
        errorDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            padding: 10px;
            background: #ff5252;
            color: white;
            text-align: center;
            z-index: 99999;
            font-weight: bold;
        `;
        document.body.prepend(errorDiv);
    }
    errorDiv.textContent = message;
}

function hideConnectionError() {
    const errorDiv = document.getElementById('connection-error');
    if (errorDiv) errorDiv.remove();
}

// Make Firebase available globally
window.db = db;
window.auth = auth;

// Authentication with retry
export async function initAuth(maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const userCredential = await signInAnonymously(auth);
            console.log('✅ Signed in anonymously:', userCredential.user.uid);
            monitorConnection();
            return userCredential.user;
        } catch (error) {
            console.error(`❌ Auth attempt ${i + 1} failed:`, error);
            if (i === maxRetries - 1) {
                showConnectionError('Authentication failed. Please refresh the page.');
                throw error;
            }
            await new Promise(r => setTimeout(r, 1000 * (i + 1)));
        }
    }
}

// Realtime Database Functions with Error Handling

// Add order to database
export async function addOrder(orderData, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const ordersRef = ref(db, 'orders');
            const newOrderRef = push(ordersRef);
            await set(newOrderRef, {
                ...orderData,
                timestamp: Date.now(),
                status: 'pending'
            });
            console.log('✅ Order added:', newOrderRef.key);
            return newOrderRef.key;
        } catch (error) {
            console.error(`❌ Order attempt ${i + 1} failed:`, error);
            if (i === maxRetries - 1) throw error;
            await new Promise(r => setTimeout(r, 1000));
        }
    }
}

// Call waiter
export async function callWaiter(tableNumber, request, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const callsRef = ref(db, 'waiterCalls');
            const newCallRef = push(callsRef);
            await set(newCallRef, {
                tableNumber,
                request,
                timestamp: Date.now(),
                status: 'active',
                handled: false
            });
            console.log('✅ Waiter called:', newCallRef.key);
            return newCallRef.key;
        } catch (error) {
            console.error(`❌ Call attempt ${i + 1} failed:`, error);
            if (i === maxRetries - 1) throw error;
            await new Promise(r => setTimeout(r, 1000));
        }
    }
}

// Process payment
export async function processPayment(paymentData, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const paymentsRef = ref(db, 'payments');
            const newPaymentRef = push(paymentsRef);
            await set(newPaymentRef, {
                ...paymentData,
                timestamp: Date.now(),
                status: 'completed'
            });
            console.log('✅ Payment processed:', newPaymentRef.key);
            return newPaymentRef.key;
        } catch (error) {
            console.error(`❌ Payment attempt ${i + 1} failed:`, error);
            if (i === maxRetries - 1) throw error;
            await new Promise(r => setTimeout(r, 1000));
        }
    }
}

// Get menu items
export async function getMenuItems() {
    try {
        const menuRef = ref(db, 'menuItems');
        const snapshot = await get(menuRef);
        const data = snapshot.val();
        return data ? Object.keys(data).map(key => ({ id: key, ...data[key] })) : [];
    } catch (error) {
        console.error('❌ Error getting menu items:', error);
        throw error;
    }
}

// Real-time listener for orders with error handling
export function listenToOrders(callback, onError) {
    try {
        const ordersRef = ref(db, 'orders');
        return onValue(ordersRef, (snapshot) => {
            try {
                const data = snapshot.val();
                const orders = data ? Object.keys(data).map(key => ({ id: key, ...data[key] })) : [];
                callback(orders);
            } catch (error) {
                console.error('❌ Error processing orders:', error);
                if (onError) onError(error);
            }
        }, (error) => {
            console.error('❌ Orders listener error:', error);
            if (onError) onError(error);
        });
    } catch (error) {
        console.error('❌ Failed to setup orders listener:', error);
        if (onError) onError(error);
    }
}

// Real-time listener for waiter calls
export function listenToWaiterCalls(callback, onError) {
    try {
        const callsRef = ref(db, 'waiterCalls');
        return onValue(callsRef, (snapshot) => {
            try {
                const data = snapshot.val();
                const calls = data ? Object.keys(data).map(key => ({ id: key, ...data[key] })) : [];
                callback(calls);
            } catch (error) {
                console.error('❌ Error processing calls:', error);
                if (onError) onError(error);
            }
        }, (error) => {
            console.error('❌ Calls listener error:', error);
            if (onError) onError(error);
        });
    } catch (error) {
        console.error('❌ Failed to setup calls listener:', error);
        if (onError) onError(error);
    }
}

// Update order status
export async function updateOrderStatus(orderId, status, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const orderRef = ref(db, `orders/${orderId}`);
            await update(orderRef, { status });
            console.log('✅ Order status updated:', orderId, status);
            return;
        } catch (error) {
            console.error(`❌ Update attempt ${i + 1} failed:`, error);
            if (i === maxRetries - 1) throw error;
            await new Promise(r => setTimeout(r, 1000));
        }
    }
}

// Update call status
export async function updateCallStatus(callId, handled, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const callRef = ref(db, `waiterCalls/${callId}`);
            await update(callRef, { handled, status: 'resolved' });
            console.log('✅ Call status updated:', callId);
            return;
        } catch (error) {
            console.error(`❌ Update attempt ${i + 1} failed:`, error);
            if (i === maxRetries - 1) throw error;
            await new Promise(r => setTimeout(r, 1000));
        }
    }
}

// Cleanup old data (run periodically)
export async function cleanupOldData() {
    try {
        const now = Date.now();
        const twentyFourHoursAgo = now - (24 * 60 * 60 * 1000); // 24 hours ago
        
        // Clean up tables
        const tablesRef = ref(db, 'tables');
        const tablesSnapshot = await get(tablesRef);
        const tablesData = tablesSnapshot.val();
        
        if (tablesData) {
            for (const [tableId, tableData] of Object.entries(tablesData)) {
                // Remove if expired OR older than 24 hours
                if ((tableData.expiresAt && tableData.expiresAt < now) || 
                    (tableData.timestamp && tableData.timestamp < twentyFourHoursAgo)) {
                    await remove(ref(db, `tables/${tableId}`));
                    console.log('🗑️ Cleaned up expired table:', tableId);
                }
            }
        }
        
        // Clean up orders
        const ordersRef = ref(db, 'orders');
        const ordersSnapshot = await get(ordersRef);
        const ordersData = ordersSnapshot.val();
        
        if (ordersData) {
            for (const [orderId, orderData] of Object.entries(ordersData)) {
                if (orderData.timestamp && orderData.timestamp < twentyFourHoursAgo) {
                    await remove(ref(db, `orders/${orderId}`));
                    console.log('🗑️ Cleaned up old order:', orderId);
                }
            }
        }
        
        // Clean up notifications
        const notificationsRef = ref(db, 'notifications');
        const notifSnapshot = await get(notificationsRef);
        const notifData = notifSnapshot.val();
        
        if (notifData) {
            for (const [notifId, notif] of Object.entries(notifData)) {
                if (notif.timestamp && notif.timestamp < twentyFourHoursAgo) {
                    await remove(ref(db, `notifications/${notifId}`));
                    console.log('🗑️ Cleaned up old notification:', notifId);
                }
            }
        }
        
        // Clean up waiter calls
        const callsRef = ref(db, 'waiterCalls');
        const callsSnapshot = await get(callsRef);
        const callsData = callsSnapshot.val();
        
        if (callsData) {
            for (const [callId, callData] of Object.entries(callsData)) {
                if (callData.timestamp && callData.timestamp < twentyFourHoursAgo) {
                    await remove(ref(db, `waiterCalls/${callId}`));
                    console.log('🗑️ Cleaned up old waiter call:', callId);
                }
            }
        }
        
        // Clean up payments
        const paymentsRef = ref(db, 'payments');
        const paymentsSnapshot = await get(paymentsRef);
        const paymentsData = paymentsSnapshot.val();
        
        if (paymentsData) {
            for (const [paymentId, paymentData] of Object.entries(paymentsData)) {
                if (paymentData.timestamp && paymentData.timestamp < twentyFourHoursAgo) {
                    await remove(ref(db, `payments/${paymentId}`));
                    console.log('🗑️ Cleaned up old payment:', paymentId);
                }
            }
        }
        
        console.log('✅ Cleanup completed at:', new Date().toLocaleString());
    } catch (error) {
        console.error('❌ Cleanup error:', error);
    }
}

// Initialize auth on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuth);
} else {
    initAuth();
}

// Run cleanup every hour
setInterval(cleanupOldData, 60 * 60 * 1000);

console.log('🚀 Firebase config loaded - Production Ready');

export { db, auth, isOnline };
