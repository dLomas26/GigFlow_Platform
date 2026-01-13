# GigFlow - Freelance Marketplace Platform

A full-stack freelance marketplace application where clients can post jobs and freelancers can submit bids. Built with the MERN stack.

## Live Demo

| Part                     | Live URL                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| **Frontend (Vercel)**    | [https://gig-flow-platform-gamma.vercel.app/](https://gig-flow-platform-gamma.vercel.app/) |
| **Backend API (Render)** | [https://gigflow-platform-sse5.onrender.com](https://gigflow-platform-sse5.onrender.com)   |


## Features

### Core Features
- **User Authentication**: Secure sign-up and login with JWT and HttpOnly cookies
- **Fluid Roles**: Any user can act as both a client (post jobs) and a freelancer (submit bids)
- **Gig Management**: Full CRUD operations for job postings
- **Search & Filter**: Search gigs by title in real-time
- **Bidding System**: Freelancers can submit bids with custom proposals and pricing
- **Hiring Logic**: Atomic transaction-based hiring process with automatic bid rejection

### Bonus Features
- **MongoDB Transactions**: Race condition prevention during the hiring process
- **Real-time Notifications**: Socket.io integration for instant hire notifications

## Technical Stack

- **Frontend**: React.js with Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **State Management**: React Context API
- **Authentication**: JWT with HttpOnly cookies
- **Real-time**: Socket.io

## Project Structure

```
project/
├── backend/
│   ├── models/          # MongoDB models (User, Gig, Bid)
│   ├── routes/          # API routes (auth, gigs, bids)
│   ├── middleware/      # Authentication middleware
│   ├── server.js        # Express server with Socket.io
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components (Navbar)
│   │   ├── pages/       # Page components (Home, Login, etc.)
│   │   ├── context/     # AuthContext for state management
│   │   ├── App.jsx      # Main app component with routing
│   │   └── main.jsx     # Entry point
│   ├── index.html
│   └── package.json
│
└── README.md
```

## API Endpoints

| Category | Method | Endpoint | Description |
|----------|--------|----------|-------------|
| Auth | POST | `/api/auth/register` | Register new user |
| Auth | POST | `/api/auth/login` | Login & set HttpOnly Cookie |
| Auth | POST | `/api/auth/logout` | Logout user |
| Auth | GET | `/api/auth/me` | Get current user |
| Gigs | GET | `/api/gigs` | Fetch all open gigs (with search) |
| Gigs | GET | `/api/gigs/my-gigs` | Get user's posted gigs |
| Gigs | GET | `/api/gigs/:id` | Get single gig details |
| Gigs | POST | `/api/gigs` | Create a new job post |
| Bids | POST | `/api/bids` | Submit a bid for a gig |
| Bids | GET | `/api/bids/:gigId` | Get all bids for a gig (Owner only) |
| Bids | GET | `/api/bids/my-bids/all` | Get user's submitted bids |
| Hiring | PATCH | `/api/bids/:bidId/hire` | Hire a freelancer (Atomic update) |

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  timestamps: true
}
```

### Gig
```javascript
{
  title: String,
  description: String,
  budget: Number,
  ownerId: ObjectId (ref: User),
  status: String (enum: ['open', 'assigned']),
  timestamps: true
}
```

### Bid
```javascript
{
  gigId: ObjectId (ref: Gig),
  freelancerId: ObjectId (ref: User),
  message: String,
  price: Number,
  status: String (enum: ['pending', 'hired', 'rejected']),
  timestamps: true
}
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/gigflow
JWT_SECRET=your_secure_jwt_secret_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

4. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### MongoDB Setup

**Option 1: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/gigflow`

**Option 2: MongoDB Atlas (Cloud)**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster
- Get your connection string
- Update `MONGODB_URI` in `.env` file

## Usage Guide

### As a Client (Posting Jobs)

1. **Register/Login**: Create an account or sign in
2. **Post a Gig**: Click "Post Gig" and fill in job details (title, description, budget)
3. **View Bids**: Go to "My Gigs" and click "View Bids" on any gig
4. **Hire a Freelancer**: Review bids and click "Hire" on your preferred candidate
   - The gig status automatically changes to "assigned"
   - The selected bid is marked as "hired"
   - All other bids are automatically marked as "rejected"

### As a Freelancer (Bidding on Jobs)

1. **Register/Login**: Create an account or sign in
2. **Browse Gigs**: View available jobs on the home page
3. **Search**: Use the search bar to find specific gigs
4. **Submit a Bid**: Click on a gig, write your proposal, and submit your bid price
5. **Track Bids**: Go to "My Bids" to see all your submitted bids and their status
6. **Get Hired**: Receive a real-time notification when a client hires you

## Key Features Explained

### Hiring Logic (Critical Feature)

The hiring process is implemented with MongoDB transactions to ensure data consistency:

1. **Atomic Operation**: All updates happen in a single transaction
2. **Race Condition Prevention**: Multiple simultaneous hire attempts are handled safely
3. **Automatic Updates**:
   - Gig status: `open` → `assigned`
   - Hired bid status: `pending` → `hired`
   - Other bids status: `pending` → `rejected`

### Real-time Notifications

When a freelancer is hired:
- The system emits a Socket.io event to the freelancer
- A real-time alert appears without page refresh
- The notification includes the gig title and details

### Security Features

- **Password Hashing**: Bcrypt with 10 salt rounds
- **JWT Tokens**: Secure tokens stored in HttpOnly cookies
- **Protected Routes**: Middleware-based authentication
- **Owner Validation**: Only gig owners can view bids and hire freelancers
- **CORS Configuration**: Proper cross-origin resource sharing setup

## Testing the Application

### Test Scenario: Complete Hiring Flow

1. **Create two accounts**: One for client, one for freelancer
2. **As Client**: Post a new gig with a budget
3. **As Freelancer**: Browse gigs, find the posted gig, submit a bid
4. **As Client**: Go to "My Gigs", click "View Bids", see the freelancer's bid
5. **As Client**: Click "Hire" on the bid
6. **As Freelancer**: Receive instant notification about being hired
7. **Verify**: Check that gig status is "assigned" and bid status is "hired"

### Testing Race Conditions

To test the transaction safety:
1. Create multiple freelancer accounts
2. Submit multiple bids on the same gig
3. Try to hire multiple freelancers simultaneously (requires automation)
4. Verify only one bid is hired and others are rejected

## Environment Variables

Create a `.env` file in the backend directory with these variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_string
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

See `.env.example` for reference.

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Technologies Used

### Backend
- **Express.js**: Web application framework
- **Mongoose**: MongoDB object modeling
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token generation and verification
- **cookie-parser**: Parse HTTP cookies
- **cors**: Enable CORS
- **socket.io**: Real-time bidirectional communication

### Frontend
- **React 18**: UI library
- **React Router DOM**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server
- **Socket.io Client**: Real-time client connection


## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env` file
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Change `PORT` in backend `.env` file
- Change port in frontend `vite.config.js`

### Socket.io Connection Issues
- Check CORS configuration
- Ensure backend URL is correct in `AuthContext.jsx`
- Verify both servers are running

## Contributing

This is an internship assignment project. For any questions or issues, please contact the development team.

## License

This project is created for educational purposes as part of a full-stack development internship assignment.

## Author

Created as part of the Full Stack Development Internship Assignment for ServiceHive.


