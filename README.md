# Academic Counseling System

A full-stack AI-based academic counseling system built with React/JSX frontend and Node.js/Express backend with MongoDB.

## Features

- **User Authentication**: Secure login and signup using JWT tokens
- **ML-Powered Predictions**: Predicts student grades based on:
  - Attendance Percentage (60-100%)
  - Study Hours Per Week (1-20 hours)
  - Assignment Completion Rate (50-100%)
  - Class Engagement Score (1-10)

- **Performance Classification**:
  - Fail: < 50%
  - Average: 50-69%
  - Good: 70-89%
  - Excellent: 90-100%

- **Personalized Recommendations**: Counterfactual analysis engine that suggests specific improvements to reach next performance level
- **Interactive Dashboard**: Real-time grade prediction with visual feedback

## Tech Stack

**Frontend:**
- React 18 with JSX
- Tailwind CSS for styling
- Lucide React for icons
- Vite for bundling

**Backend:**
- Node.js with Express
- MongoDB for data persistence
- JWT for authentication
- bcryptjs for password hashing

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas connection)
- npm or yarn

## Installation

1. **Clone the repository and install dependencies:**
```bash
npm install
```

2. **Set up MongoDB:**

   **Option A: Local MongoDB**
   ```bash
   # Make sure MongoDB is running locally on port 27017
   # For macOS with Homebrew:
   brew services start mongodb-community

   # For Windows:
   # Start MongoDB from Services or run: mongod
   ```

   **Option B: MongoDB Atlas (Cloud)**
   - Create an account at https://www.mongodb.com/cloud/atlas
   - Create a cluster and get your connection string

3. **Configure environment variables:**

   Create a `.env` file in the project root:
   ```
   MONGODB_URI=mongodb://localhost:27017/academic-counseling
   JWT_SECRET=your-secret-key-change-in-production
   PORT=5000
   VITE_API_URL=http://localhost:5000
   ```

   For MongoDB Atlas, use:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/academic-counseling
   ```

## Running the Application

### Development Mode (Both Frontend and Backend)

```bash
npm run dev
```

This runs both the backend server (port 5000) and frontend dev server (port 5173) concurrently.

### Run Backend Only
```bash
npm run dev:backend
```

### Run Frontend Only
```bash
npm run dev:frontend
```

### Production Build
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## Project Structure

```
academic-counseling-system/
├── src/                          # Frontend source
│   ├── components/
│   │   ├── LoginForm.jsx         # Authentication component
│   │   └── Dashboard.jsx         # Main dashboard
│   ├── contexts/
│   │   └── AuthContext.jsx       # Authentication context
│   ├── lib/
│   │   └── mlModel.js            # ML prediction logic
│   ├── App.jsx                   # Main app component
│   └── main.tsx                  # Entry point
├── server/                       # Backend source
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── StudentAssessment.js  # Assessment schema
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   └── assessments.js        # Assessment routes
│   ├── middleware/
│   │   └── auth.js               # JWT middleware
│   └── index.js                  # Express server
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## API Endpoints

### Authentication

**POST /api/auth/signup**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**POST /api/auth/login**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**GET /api/auth/me** (Requires Bearer token)

### Student Assessments

**POST /api/assessments** (Create assessment)
```json
{
  "attendance_percentage": 85,
  "study_hours_per_week": 12,
  "assignment_completion_rate": 90,
  "class_engagement_score": 8
}
```

**GET /api/assessments** (Get all assessments)

**GET /api/assessments/:id** (Get single assessment)

**PUT /api/assessments/:id** (Update assessment)

**DELETE /api/assessments/:id** (Delete assessment)

All endpoints except signup and login require JWT authentication in the Authorization header:
```
Authorization: Bearer <token>
```

## How It Works

1. **Grade Prediction**: Uses normalized weighted formula on student metrics
2. **Recommendations**: Simulates incremental improvements to identify specific targets
3. **Performance Labels**: Categorizes grades into four levels for clarity

## Features in Detail

### Real-time Prediction
Adjust any metric on the dashboard and see your predicted grade update instantly.

### Smart Recommendations
The system analyzes current performance and suggests:
- How much to increase study hours
- How much to improve attendance
- How much to improve assignment completion
- How much to improve class engagement

Each recommendation shows:
- Current value
- Target value
- Expected grade improvement
- Next performance level

## Security

- Passwords are hashed using bcryptjs
- JWT tokens expire after 30 days
- All assessment data is user-specific via MongoDB queries
- CORS enabled for frontend/backend communication

## Development

- All JSX components are in the `src/` directory
- All backend code is in the `server/` directory
- Shared utilities are in `src/lib/`
- Use `npm run dev` to start both servers together

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running (check with `mongosh` or MongoDB Compass)
- Verify MONGODB_URI in .env is correct
- Check network access if using MongoDB Atlas

**Port Already in Use:**
- Backend: Change PORT in .env
- Frontend: Vite will automatically use next available port

**CORS Error:**
- Ensure VITE_API_URL matches your backend URL
- Check if backend server is running

## Future Enhancements

- Save assessment history and progress tracking
- Generate PDF reports of recommendations
- Integrate with LMS systems
- Advanced analytics and visualizations
- Mobile app version

## License

MIT
