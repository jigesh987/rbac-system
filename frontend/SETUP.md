# Frontend Setup Instructions

## Prerequisites
- Node.js 16+ and npm
- Backend server running on http://localhost:8000

## Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── api/
│   └── axios.ts              # API configuration with interceptors
├── auth/
│   ├── AuthContext.tsx       # Authentication context
│   └── ProtectedRoute.tsx    # Route protection component
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   └── RoleBadge.tsx        # Role display component
├── pages/
│   ├── Login.tsx            # Login page
│   ├── Register.tsx         # Registration page
│   ├── Dashboard.tsx        # Main dashboard
│   ├── Profile.tsx          # User profile
│   ├── Reports.tsx          # Manager reports
│   └── UserManagement.tsx   # Admin user management
├── App.tsx                  # Main app component
└── main.tsx                 # Entry point
```

## Features

- **JWT Authentication**: Automatic token handling
- **Role-based Routing**: Pages shown based on user role
- **Responsive Design**: Works on desktop and mobile
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during API calls

## User Roles & Access

- **User**: Profile page only
- **Manager**: Profile + Reports
- **Admin**: Profile + Reports + User Management

## Default Test Users

After registering, you can ask an admin to change your role, or create users directly in the database with different roles for testing.