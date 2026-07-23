# CloudCost Monitor AI

A production-focused **FinOps dashboard** for monitoring cloud spend, detecting cost anomalies, estimating architecture costs, and automating savings workflows across AWS, Azure, and GCP.

## 🎯 Features

- **📊 Executive Dashboard** - Real-time spend tracking, budget utilization, and cost trends
- **🏗️ Architecture Planner** - Multi-cloud cost estimation and provider comparison
- **⚠️ Alert Center** - Anomaly detection and cost spike notifications
- **⚙️ Automation Workflows** - Savings recommendations and policy management
- **🌗 Theme Switching** - Light and dark mode with persistent preferences
- **💾 Production Database** - MongoDB Atlas integration for persistent storage
- **🔐 Secure Backend** - JWT authentication, encrypted passwords, CORS protection

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+
- **npm** or yarn
- **MongoDB Atlas** account (free tier available)
- **Git**

### Frontend Setup

```bash
# Navigate to root directory
cd CloudCostMonitorAI

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at `http://localhost:5174`

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file with MongoDB connection
# Copy the connection string from MongoDB Atlas
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/cloudcostmonitorai
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=12
EOF

# Start backend server
npm run dev
```

Backend will be available at `http://localhost:5000`

### MongoDB Atlas Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write permissions
3. Whitelist your IP address
4. Get the Node.js connection string
5. Add to `server/.env` as `MONGODB_URI`

## 📁 Project Structure

### Frontend (`/src`)
```
src/
├── components/      # Reusable UI components and layouts
├── pages/          # Route-level screens (Dashboard, Architecture, etc.)
├── routes/         # React Router configuration
├── services/       # API client and backend calls
├── context/        # Global state (Theme, Auth)
├── hooks/          # Custom React hooks
├── styles/         # Tailwind CSS and global styles
├── data/           # Static metadata (navigation, etc.)
└── utils/          # Helper functions
```

### Backend (`/server/src`)
```
server/src/
├── routes/         # API endpoint definitions
├── controllers/    # Request/response handlers
├── services/       # Business logic and calculations
├── repositories/   # Database access layer
├── models/         # Mongoose schemas
├── middleware/     # Auth, validation, error handling
├── config/         # Database connection
├── utils/          # Helper utilities
└── server.js       # Express app entry point
```

## 🏗️ Architecture

### Frontend Flow
```
Route → Layout → Page → UI Components → API Client → Backend
```

### Backend Flow
```
Route → Validation Middleware → Controller → Service → Repository → Model → MongoDB
```

This **layered architecture** ensures:
- ✅ Thin, testable UI layer
- ✅ Reusable business logic
- ✅ Isolated database access
- ✅ Clean separation of concerns
- ✅ Easy to scale and maintain

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Axios** - HTTP client

### Backend
- **Node.js + Express** - API server
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin requests
- **Morgan** - Request logging

### Database
- **MongoDB Atlas** - Cloud database

## 📚 API Routes

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/me` - Get current user

### Architecture
- `GET /api/v1/architectures` - List saved architectures
- `POST /api/v1/architectures/estimate` - Estimate cost
- `POST /api/v1/architectures` - Save architecture

### Dashboard
- `GET /api/v1/dashboard/summary` - Get spend summary

### Projects
- `GET /api/v1/projects` - List projects
- `POST /api/v1/projects` - Create project

## 🔧 Environment Variables

### Frontend (`.env`)
```env
VITE_API_BASE_URL=http://localhost:5000
```

### Backend (`server/.env`)
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/cloudcostmonitorai
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=12
NODE_ENV=development
```

## 📦 Build & Deploy

### Build Frontend
```bash
npm run build
```

Generates optimized production build in `dist/`

### Build Backend
Backend runs directly from source in development. For production, prepare Node.js environment.

## ✅ Testing

### Frontend Tests
```bash
npm run lint
```

### Backend Tests
```bash
cd server
npm run lint
```

## 🎨 Theme System

The app includes a **light/dark theme switcher**:
- Themes are stored in **local storage**
- System preference is detected automatically
- All components use **Tailwind `dark:` variants**
- Smooth transitions between modes

## 🔐 Security Best Practices

✅ Passwords are hashed with bcrypt  
✅ JWT tokens for stateless authentication  
✅ CORS restricted to frontend origin  
✅ Helmet security headers enabled  
✅ Input validation on all routes  
✅ `.env` credentials never committed to git  

## 📌 Key Design Decisions

1. **Layered Architecture** - Controllers → Services → Repositories keeps code testable and maintainable
2. **React Router** - Client-side routing for better UX
3. **Centralized API Client** - Single Axios instance for consistent error handling
4. **Theme Context** - Global theme state without Redux complexity
5. **MongoDB with Mongoose** - Flexible schema with validation
6. **JWT Auth** - Stateless, scalable authentication

## 🚦 Next Steps

- [ ] Connect all dashboard metrics to backend APIs
- [ ] Implement user authentication flow
- [ ] Add real cloud pricing feeds (AWS Pricing API, Azure Cost Management)
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Railway or Heroku
- [ ] Set up CI/CD pipeline with GitHub Actions
- [ ] Add comprehensive API documentation

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss proposed changes.

## 📞 Support

For issues or questions, please create a GitHub issue or contact the development team.
