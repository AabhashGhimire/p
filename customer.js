// Customer Portal JavaScript

// Import Firebase functions
import { callWaiter, processPayment } from './firebase-config.js';

// Notification function (in case script.js doesn't load)
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.classList.add('notification');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(-100px);
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(10px);
        color: #fff;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-size: 1rem;
        font-weight: 500;
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        max-width: 90%;
        text-align: center;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // Animate out
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(-100px)';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 2000);
}

function showFeature(featureName) {
    const messages = {
        'Menu': '📖 Opening digital menu...',
        'Call Waiter': '🛎️ Calling your waiter...',
        'QR Payment': '📱 Generating QR code for payment...'
    };
    
    // Navigate immediately for Menu, show notification for others
    if (featureName === 'Menu') {
        window.location.href = 'menu.html';
        return;
    }
    
    showNotification(messages[featureName] || `Opening ${featureName}...`);
    
    // Simulate feature loading
    setTimeout(() => {
        console.log(`${featureName} feature activated`);
        
        switch(featureName) {
            case 'Call Waiter':
                handleCallWaiter();
                break;
            case 'QR Payment':
                showQRModal();
                break;
        }
    }, 500);
}

// Handle Call Waiter with Firebase
async function handleCallWaiter() {
    const tableNumber = prompt('Please enter your table number:');
    if (tableNumber) {
        try {
            await callWaiter(tableNumber, 'Customer needs assistance');
            showNotification('✅ Waiter has been notified! They will be with you shortly.');
            
            // TODO: Add waiter mobile notification here
            // Options:
            // 1. Firebase Cloud Messaging (FCM) - send push notification to waiter's phone
            // 2. Twilio SMS - send SMS to waiter's mobile number
            // 3. WhatsApp Business API - send WhatsApp message
            // 4. OneSignal - free push notifications
            // 5. Pusher - real-time notifications
            
            // Example with FCM (requires waiter app with FCM token):
            // await sendNotificationToWaiter({
            //     title: 'New Table Call',
            //     body: `Table ${tableNumber} needs assistance`,
            //     tableNumber: tableNumber
            // });
            
        } catch (error) {
            showNotification('❌ Failed to call waiter. Please try again.');
        }
    }
}

function showQRModal() {
    // Create modal for QR payment - Mobile Friendly
    const modal = document.createElement('div');
    modal.className = 'qr-modal';
    modal.innerHTML = `
        <div class="qr-modal-content">
            <button class="qr-close" onclick="this.closest('.qr-modal').remove()">×</button>
            <h2>Scan to Pay</h2>
            <div class="qr-code">
                <img src="https://i.ibb.co/BH1ZxF34/cleaned-qr.png" alt="Payment QR Code" style="width: 200px; height: 200px; display: block;">
            </div>
            <p>Scan this QR code with your payment app</p>
            <div class="payment-amount">Total: $0.00</div>
            <button class="qr-close-btn" onclick="this.closest('.qr-modal').remove()">Close</button>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
        padding: 20px;
        box-sizing: border-box;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .qr-modal-content {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            padding: 2rem 1.5rem;
            border-radius: 20px;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            position: relative;
            width: 100%;
            max-width: 320px;
            animation: slideUp 0.4s ease;
            box-sizing: border-box;
        }
        
        @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .qr-modal-content h2 {
            color: #fff;
            margin-bottom: 1.2rem;
            font-size: 1.5rem;
            margin-top: 0.5rem;
        }
        
        .qr-code {
            background: #fff;
            padding: 1.2rem;
            border-radius: 12px;
            margin-bottom: 1.2rem;
            display: inline-block;
        }
        
        .qr-placeholder {
            font-family: monospace;
            font-size: 0.7rem;
            line-height: 1.1;
            color: #000;
        }
        
        .qr-modal-content p {
            color: rgba(255, 255, 255, 0.7);
            margin-bottom: 0.8rem;
            font-size: 0.9rem;
        }
        
        .payment-amount {
            font-size: 1.3rem;
            color: #00ff88;
            font-weight: 600;
            margin-bottom: 1.2rem;
        }
        
        .qr-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            color: rgba(255, 255, 255, 0.6);
            font-size: 1.8rem;
            cursor: pointer;
            transition: color 0.3s;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .qr-close:hover {
            color: #fff;
        }
        
        .qr-close-btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #fff;
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            width: 100%;
        }
        
        .qr-close-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }
        
        @media (max-width: 480px) {
            .qr-modal-content {
                padding: 1.5rem 1.2rem;
                max-width: 280px;
            }
            
            .qr-modal-content h2 {
                font-size: 1.3rem;
            }
            
            .qr-code {
                padding: 1rem;
            }
            
            .qr-placeholder {
                font-size: 0.6rem;
            }
            
            .payment-amount {
                font-size: 1.1rem;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Override the notification function for customer page
document.addEventListener('DOMContentLoaded', function() {
    // Add specific animations for customer buttons
    const customerButtons = document.querySelectorAll('.customer-options .animated-btn');
    
    customerButtons.forEach((button, index) => {
        button.style.animationDelay = `${0.5 + (index * 0.2)}s`;
    });
});
