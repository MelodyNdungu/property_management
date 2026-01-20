# RM Property Management System 🏢

A modern, vibrant, and fully responsive web-based property management system built for Kenyan landlords and property managers.

![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 👨‍💼 Admin Features
- **📊 Dashboard**: Real-time overview of properties, tenants, rent collection, and arrears
- **🏢 Property Management**: Full CRUD operations for properties and units
- **👥 Tenant Management**: Manage tenant information and unit assignments
- **💰 Payment Tracking**: Record and track rent payments with M-Pesa references
- **📄 Bill Management**: Track utility bills (water, electricity, garbage, service charges)
- **📈 Reports**: Generate and export reports in PDF and Excel formats
- **📢 Announcements**: Send notifications to tenants
- **⚙️ Settings**: Configure system preferences, M-Pesa details, and notifications

### 🏠 Tenant Features
- **📊 Dashboard**: View rent balance, payment history, and announcements
- **💳 Payment History**: Track all rent payments and download receipts
- **📄 Bills**: View and track utility bills with status indicators
- **📢 Announcements**: Receive updates from property management

## 🎨 UI Highlights

- **Vibrant Design**: Modern gradient-based UI with smooth animations
- **Fully Responsive**: Mobile-first design that works on all devices
- **Dark Sidebar**: Professional navigation with hover effects
- **Animated Components**: Smooth transitions and floating elements
- **Glassmorphism**: Modern backdrop blur effects
- **Interactive Cards**: Hover effects and scale animations

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: TailwindCSS with custom gradients and animations
- **Routing**: React Router v6
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useContext)
- **Data Persistence**: LocalStorage (browser-based)

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/rm-property-management.git
cd rm-property-management
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🔐 Demo Credentials

### Admin Login
- **Email**: `admin@demo.com`
- **Password**: `admin123`

### Tenant Login
- **Email**: `tenant@demo.com`
- **Password**: `tenant123`
- **House Number**: `A101`

## 💾 Database Setup

### Current Setup (LocalStorage)
The application currently uses browser LocalStorage for data persistence. Data is stored locally in your browser.

### Viewing Data
To view the stored data:
1. Open browser DevTools (F12)
2. Go to **Application** tab
3. Click **Local Storage** → `http://localhost:3000`
4. Look for keys starting with `rm_`

### Clearing Data
```javascript
// In browser console
localStorage.clear()
```

### Future Database Options
For production, consider:
- **Firebase**: Real-time database with authentication
- **Supabase**: PostgreSQL with built-in auth
- **MongoDB Atlas**: NoSQL cloud database
- **PostgreSQL**: Traditional relational database

## 📁 Project Structure

```
kenya-property-management/
├── public/
│   └── index.html
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Sidebar.tsx
│   ├── contexts/          # React context providers
│   │   └── AuthContext.tsx
│   ├── pages/             # Page components
│   │   ├── AdminDashboard.tsx
│   │   ├── TenantDashboard.tsx
│   │   ├── Properties.tsx
│   │   ├── Tenants.tsx
│   │   ├── Payments.tsx
│   │   ├── Bills.tsx
│   │   ├── Reports.tsx
│   │   ├── Announcements.tsx
│   │   ├── Settings.tsx
│   │   └── Login.tsx
│   ├── services/          # Data services
│   │   ├── mockData.ts
│   │   └── localStorage.ts
│   ├── types/             # TypeScript definitions
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── exportUtils.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── tailwind.config.js
├── package.json
└── README.md
```

## 📜 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (not recommended)

## 🎯 Key Functionalities

### Property Management
- ✅ Add/Edit/Delete properties
- ✅ Add units to properties
- ✅ Track occupancy status
- ✅ View property statistics

### Tenant Management
- ✅ Add/Edit/Delete tenants
- ✅ Assign tenants to units
- ✅ Track move-in dates
- ✅ View tenant details

### Reports & Export
- ✅ Rent collection reports
- ✅ Arrears reports
- ✅ Bills summary
- ✅ Occupancy reports
- ✅ Export to PDF
- ✅ Export to Excel/CSV

## 🌐 Deployment

### Deploy to Netlify
```bash
npm run build
# Drag and drop the 'build' folder to Netlify
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 🔮 Future Enhancements

- [ ] Backend API integration (Node.js/Express)
- [ ] Real M-Pesa payment integration
- [ ] SMS notifications via Africa's Talking
- [ ] Email notifications
- [ ] Maintenance request system
- [ ] Multi-admin roles (caretaker, accountant)
- [ ] Automated late payment penalties
- [ ] Tenant portal mobile app
- [ ] Document management (lease agreements)
- [ ] Advanced analytics and insights

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for Kenyan property managers

---

**Note**: This is a demo application. For production use, implement proper backend authentication, database, and security measures. License - See LICENSE file for details

## Support

For support, email support@propertymanager.co.ke
