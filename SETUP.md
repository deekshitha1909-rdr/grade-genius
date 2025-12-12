# Quick Setup Guide

## Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Configure MongoDB

### Local MongoDB (Recommended for Development)
```bash
# macOS (using Homebrew)
brew services start mongodb-community

# Windows
# Download from: https://www.mongodb.com/try/download/community
# Run: mongod
```

### MongoDB Atlas (Cloud)
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string

## Step 3: Setup Environment Variables

Create `.env` file in project root:

```env
# For Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/academic-counseling

# For MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/academic-counseling

# Authentication
JWT_SECRET=your-secret-key-change-in-production

# Server Configuration
PORT=5000
VITE_API_URL=http://localhost:5000
```

## Step 4: Run the Application

```bash
# Start both frontend and backend
npm run dev

# Backend runs on: http://localhost:5000
# Frontend runs on: http://localhost:5173
```

## Step 5: Test the Application

1. Open http://localhost:5173 in your browser
2. Create a new account
3. Adjust metrics using the sliders
4. View predicted grade and recommendations

## Troubleshooting

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# macOS: brew services start mongodb-community
# Windows: mongod
```

### Port 5000 Already in Use
Edit `.env` and change `PORT=5001`

### Port 5173 Already in Use
Vite will automatically use the next available port (5174, 5175, etc.)

## Project Files Structure

```
src/
├── App.jsx                    # Main app with routing
├── components/
│   ├── LoginForm.jsx         # Login/Signup
│   └── Dashboard.jsx         # Main dashboard
├── contexts/
│   └── AuthContext.jsx       # Auth state management
└── lib/
    └── mlModel.js            # Grade prediction logic

server/
├── index.js                  # Express server
├── routes/
│   ├── auth.js              # Auth endpoints
│   └── assessments.js       # Assessment CRUD
├── models/
│   ├── User.js              # User schema
│   └── StudentAssessment.js # Assessment schema
└── middleware/
    └── auth.js              # JWT verification
```

## Development Tips

- Frontend auto-reloads on changes
- Backend requires restart for code changes
- Check browser console for frontend errors
- Check terminal for backend errors
- JWT tokens expire after 30 days

## Production Deployment

1. Build the frontend:
```bash
npm run build
```

2. Start production server:
```bash
npm start
```

3. Configure environment variables on your hosting platform
4. Use MongoDB Atlas for cloud database

## API Documentation

See README.md for complete API endpoint documentation
