# RBAC System (Role-Based Access Control)

A FastAPI-based Role-Based Access Control system that provides secure authentication and authorization with three distinct user roles: Admin, Manager, and User.

## 🚀 Features

- **JWT Authentication**: Secure token-based authentication system
- **Role-Based Authorization**: Three-tier access control (Admin, Manager, User)
- **Password Security**: Bcrypt hashing for secure password storage
- **MySQL Database**: Robust data persistence with SQLAlchemy ORM
- **RESTful API**: Clean and well-structured API endpoints
- **Pydantic Validation**: Request/response validation and serialization

## 🏗️ Architecture

```
rbac-system/
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── core/           # Core functionality
│   │   │   ├── roles.py    # Role definitions
│   │   │   └── security.py # JWT & password handling
│   │   ├── crud/           # Database operations
│   │   │   └── admin.py    # Admin-specific CRUD operations
│   │   ├── models/         # SQLAlchemy models
│   │   │   └── user.py     # User model
│   │   ├── routers/        # API endpoints
│   │   │   ├── admin.py    # Admin routes
│   │   │   ├── auth.py     # Authentication routes
│   │   │   ├── manager.py  # Manager routes
│   │   │   └── user.py     # User routes
│   │   ├── schemas/        # Pydantic schemas
│   │   │   ├── admin.py    # Admin schemas
│   │   │   └── user.py     # User schemas
│   │   ├── database.py     # Database configuration
│   │   ├── dependencies.py # Dependency injection
│   │   └── main.py         # FastAPI application
│   ├── .env                # Environment variables
│   ├── .gitignore         # Git ignore rules
│   └── requirements.txt   # Python dependencies
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── api/           # API configuration
│   │   ├── auth/          # Authentication logic
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   ├── package.json       # Dependencies
│   └── SETUP.md          # Frontend setup guide
└── README.md             # This file
```

## 🔐 User Roles & Permissions

### Admin
- Full system access
- View all users
- Change user roles
- Access admin dashboard

### Manager
- Access to reports
- Limited administrative functions

### User
- Basic profile access
- View own information

## 📋 Prerequisites

- Python 3.8+
- MySQL Server
- pip (Python package manager)

## ⚙️ Installation

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rbac-system
   ```

2. **Navigate to backend directory**
   ```bash
   cd backend
   ```

3. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   DATABASE_URL=mysql+pymysql://username:password@localhost:3306/rbac_db
   SECRET_KEY=your-secret-key-here
   ```

6. **Set up MySQL database**
   ```sql
   CREATE DATABASE rbac_db;
   ```

7. **Run the backend**
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Setup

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

### Access the Application

- **Backend API**: `http://localhost:8000`
- **Frontend**: `http://localhost:5173`
- **API Documentation**: `http://localhost:8000/docs`

## 📚 API Documentation

Once the server is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 🔗 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login

### User
- `GET /user/profile` - Get user profile (requires authentication)

### Manager
- `GET /manager/reports` - Access manager reports (requires manager role)

### Admin
- `GET /admin/dashboard` - Admin dashboard (requires admin role)
- `GET /admin/users` - List all users (requires admin role)
- `PUT /admin/users/{user_id}/role` - Update user role (requires admin role)

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **SQLAlchemy**: SQL toolkit and ORM
- **Pydantic**: Data validation using Python type annotations
- **PyMySQL**: MySQL database adapter
- **python-jose**: JWT token handling
- **bcrypt**: Password hashing
- **python-dotenv**: Environment variable management

### Frontend
- **React 18**: Modern UI library with hooks
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router v6**: Client-side routing
- **Axios**: HTTP client with interceptors

## 🔒 Security Features

- **JWT Tokens**: Secure authentication with 30-minute expiration
- **Password Hashing**: Bcrypt encryption for password storage
- **Role-based Access**: Endpoint protection based on user roles
- **Input Validation**: Pydantic schemas for request validation

## 📝 Usage Examples

### Register a new user
```bash
curl -X POST "http://localhost:8000/auth/register" \
     -H "Content-Type: application/json" \
     -d '{"email": "user@example.com", "password": "password123"}'
```

### Login
```bash
curl -X POST "http://localhost:8000/auth/login" \
     -H "Content-Type: application/json" \
     -d '{"email": "user@example.com", "password": "password123"}'
```

### Access protected endpoint
```bash
curl -X GET "http://localhost:8000/user/profile" \
     -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Known Issues

- Admin dashboard endpoint references non-existent `username` field
- Consider adding user profile update functionality
- Add password reset functionality

## 🚀 Future Enhancements

- [ ] Password reset functionality
- [ ] Email verification
- [ ] User profile management
- [ ] Audit logging
- [ ] Rate limiting
- [ ] API versioning
- [ ] Docker containerization
- [ ] Unit tests
- [x] Frontend integration
- [ ] Real-time notifications
- [ ] Advanced reporting dashboard
- [ ] Multi-factor authentication

## 📞 Support

For support, email support@example.com or create an issue in the repository.