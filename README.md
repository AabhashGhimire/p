# Savory Bites Restaurant Management System

A complete restaurant management system with customer ordering, kitchen management, billing, and staff portals.

## Features

### Customer Portal
- 📱 QR Code Payment
- 🔔 Call Waiter
- 📋 View Menu

### Staff Portal
- 🔐 Secure Login (Cook & Waiter)
- 🍳 Cook Dashboard - Manage orders
- 🛎️ Waiter Dashboard - Table management & billing

### Table Management (6 Tables)
- 🟢 Green = Empty
- 🔴 Red = Has Order
- 💾 Auto-save to Firebase
- ⏰ Auto-delete after 24 hours
- 🧾 Bill generation with print

## Tech Stack
- HTML5/CSS3/JavaScript
- Firebase Realtime Database
- Firebase Authentication (Anonymous)
- PWA Support

## Deployment Guide

### 1. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Realtime Database
4. Enable Authentication (Anonymous)
5. Copy your config and replace in `firebase-config.js`

### 2. Security Rules
Apply the rules from `firebase-rules.json` to your Firebase Realtime Database:
```json
{
  "rules": {
    ".read": "auth != null",
    ".write": "auth != null",
    ...
  }
}
```

### 3. Hosting Options

#### Option A: Firebase Hosting (Recommended)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

#### Option B: Netlify
1. Drag and drop your folder to Netlify
2. Or connect GitHub repo

#### Option C: Vercel
1. Install Vercel CLI
2. Run `vercel --prod`

#### Option D: Traditional Hosting
Upload all files to your web server via FTP/cPanel

### 4. PWA Icons
Create icons in these sizes and place in root:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

Use [PWA Asset Generator](https://pwa-asset-generator.nicepkg.cn/) to generate from your logo.

### 5. Environment Variables (Optional)
For better security, you can:
1. Use Firebase Hosting with environment config
2. Or use a backend proxy to hide API keys

## File Structure
```
├── index.html              # Main landing page
├── customer.html           # Customer portal
├── menu.html              # Menu display
├── staff-login.html       # Staff authentication
├── waiter.html            # Waiter dashboard
├── cook.html              # Cook dashboard
├── table1.html - table6.html  # Individual table pages
├── styles.css             # Main styles
├── customer.css           # Customer styles
├── waiter.css             # Waiter styles
├── cook.css               # Cook styles
├── table.css              # Table page styles
├── staff-login.css        # Login styles
├── script.js              # Main scripts
├── customer.js            # Customer scripts
├── firebase-config.js     # Firebase configuration
├── firebase-rules.json    # Database security rules
├── manifest.json          # PWA manifest
└── README.md              # This file
```

## Menu Configuration
Edit menu items and prices in each `tableX.html` file:
```javascript
const MENU_ITEMS = {
    'Wonderland Special Khaja': 150,
    'Nepali Khana Set': 250,
    'Breakfast Combo': 180,
    // Add more items...
};
```

## Staff Login Credentials
- **Cook**: Username: `cook123admin`, Password: `@password`
- **Waiter**: Username: `waiter`, Password: `@password`

## Database Structure
```
/tables
  /table1
    /items: [...]
    expiresAt: timestamp
  /table2...
  
/orders
  /orderId
    tableNumber: 1
    items: "..."
    status: "pending|cooking|ready|served"
    timestamp: ...

/waiterCalls
  /callId
    tableNumber: 1
    request: "..."
    handled: false
    timestamp: ...
```

## Auto-Cleanup
Data automatically deletes after 24 hours. The system checks every hour.

## Browser Support
- Chrome/Edge (Recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips
1. Enable Firebase Realtime Database caching
2. Use CDN for Firebase SDK (already configured)
3. Optimize images before uploading
4. Enable gzip compression on your server

## Troubleshooting

### "Permission Denied" Error
- Check Firebase rules are applied correctly
- Ensure anonymous auth is enabled

### Tables not showing colors
- Check browser console for errors
- Verify Firebase connection

### Offline not working
- PWA requires HTTPS
- Service worker needs to be registered

## License
MIT License - Free for commercial use

## Support
For issues or questions, check the browser console for error messages first.

## Future Enhancements
- [ ] Multi-language support
- [ ] Online payment integration
- [ ] Inventory management
- [ ] Customer feedback system
- [ ] Analytics dashboard
