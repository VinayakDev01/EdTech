# LearnHub - EdTech Learning Platform

A modern, production-ready React-based educational technology platform with courses, mock tests, interview preparation, and payment integration support.

## 🚀 Features

- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Authentication System**: JWT-based with protected routes
- **Dark/Light Mode**: Built-in theme support
- **Course Management**: Browse, filter, and enroll in courses
- **Learning Dashboard**: Track progress, continue learning, certificates
- **Mock Tests**: Practice tests with detailed analysis
- **Interview Preparation**: Q&A database with multiple difficulty levels
- **Admin Panel**: Manage courses, users, payments, and analytics
- **Payment Ready**: Integration structure for Razorpay and Stripe
- **State Management**: Redux Toolkit for scalable state
- **Reusable Components**: Modular, maintainable component structure

## 📋 Project Structure

```
src/
├── components/
│   ├── common/         # Navbar, Footer, shared components
│   ├── cards/          # CourseCard, TestCard components
│   ├── ui/             # Button, Input, Modal, etc.
│   └── layouts/        # Dashboard layout, sidebar
├── pages/
│   ├── HomePage
│   ├── LoginPage
│   ├── SignupPage
│   ├── CoursesPage
│   ├── dashboard/      # User dashboard pages
│   └── admin/          # Admin panel pages
├── redux/
│   ├── slices/         # Auth, Courses, Cart, UI slices
│   └── store.js        # Redux store configuration
├── services/
│   ├── api.js          # Axios instance and interceptors
│   ├── authService.js  # Auth API calls
│   ├── coursesService.js
│   ├── paymentService.js
│   └── mockTestService.js
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── constants/          # Constants and mock data
├── styles/             # Global styles
└── routes/             # Protected route components
```

## 🛠 Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **UI Components**: React Icons, custom components
- **Notifications**: React Hot Toast
- **Markdown**: React Markdown

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd edtech-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Update environment variables**
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The application will start at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔐 Authentication

The application uses JWT-based authentication:

- **Login**: POST `/api/auth/login`
- **Signup**: POST `/api/auth/signup`
- **Token Storage**: Stored in localStorage
- **Protected Routes**: Automatic redirect to login for unauthenticated users
- **Role-based Access**: Student and Admin roles

### Example Login Credentials (Mock)
```
Email: demo@example.com
Password: password123
```

## 📚 API Integration

The application is structured to work with a backend API. Key API endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/profile` - Get user profile

### Courses
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get single course
- `GET /courses/my-courses` - Get purchased courses
- `POST /courses/:id/lessons/:lessonId/complete` - Mark lesson complete

### Payments
- `POST /payments/initiate` - Initiate payment
- `POST /payments/verify` - Verify payment
- `GET /payments/history` - Get payment history

### Mock Tests
- `GET /mock-tests` - Get all tests
- `POST /mock-tests/:id/start` - Start test
- `POST /mock-tests/:id/submit` - Submit test answers

## 🎨 Theme Support

The application supports both light and dark modes:

- **Toggle**: Use the sun/moon icon in the navbar
- **Persistence**: Theme preference is saved in localStorage
- **Colors**: Customizable via Tailwind CSS configuration

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

## 🔑 Key Features Explained

### 1. Protected Routes
Routes are protected using JWT tokens. Unauthenticated users are redirected to login:
```jsx
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

### 2. State Management
Redux Toolkit manages global state for auth, courses, cart, and UI:
```javascript
dispatch(loginSuccess({ user, token }))
```

### 3. Reusable Components
Components are modular and reusable:
- `<Button>` - Customizable button
- `<Input>` - Form input with validation
- `<Modal>` - Dialog component
- `<CourseCard>` - Course display card

### 4. Custom Hooks
Custom hooks for common functionality:
- `useAuth()` - Authentication hook
- `useIsMobile()` - Responsive detection
- `useLocalStorage()` - LocalStorage management
- `usePagination()` - Pagination logic

## 🎯 Pages Overview

### Public Pages
- **Home** - Landing page with features showcase
- **Courses** - Browse all courses with filters
- **Tutorials** - Learning tutorials
- **Interview Prep** - Interview questions by category
- **Mock Tests** - Practice tests

### Authentication Pages
- **Login** - User login
- **Signup** - New account creation
- **Forgot Password** - Password reset

### Protected Pages (Requires Login)
- **Dashboard** - User overview and statistics
- **My Courses** - Enrolled courses and progress
- **Mock Tests** - Test history and attempts
- **Settings** - Account preferences

### Admin Pages (Admin Role Required)
- **Admin Dashboard** - Platform analytics
- **Manage Courses** - CRUD operations for courses
- **Manage Users** - User management
- **Payment Analytics** - Revenue tracking

## 💳 Payment Integration Ready

The application is structured to support payment gateways:

### Razorpay Integration Points
```javascript
// In paymentService.js
initiatePayment(courseIds, couponCode)
verifyPayment(paymentData)
```

### Implementation Steps
1. Add Razorpay script to HTML
2. Configure payment method in checkout
3. Implement payment verification in backend
4. Update course access on successful payment

## 📊 Redux Store Structure

```javascript
{
  auth: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  },
  courses: {
    courses: [],
    selectedCourse: null,
    filters: {},
    myPurchasedCourses: []
  },
  cart: {
    items: [],
    totalItems: 0,
    totalPrice: 0
  },
  ui: {
    darkMode: false,
    sidebarOpen: false,
    modals: {}
  }
}
```

## 🎨 Color Palette

- **Primary**: Sky Blue (#0ea5e9)
- **Secondary**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Danger**: Red (#ef4444)

## 📝 Development Guidelines

### Code Style
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable names
- Add comments for complex logic

### Component Pattern
```jsx
import React from 'react'
import { motion } from 'framer-motion'

const MyComponent = ({ prop1, prop2 }) => {
  return (
    <motion.div>
      {/* Component content */}
    </motion.div>
  )
}

export default MyComponent
```

### State Management
- Use Redux for global state
- Use local state for component-specific data
- Avoid prop drilling with Redux

## 🚦 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🐛 Debugging

### Enable Development Tools
```javascript
// In App.jsx
import { composeWithDevTools } from 'redux-devtools-extension'
```

### Common Issues
1. **API calls not working**: Check `VITE_API_URL` in .env
2. **Dark mode not persisting**: Clear localStorage
3. **Redux state not updating**: Check Redux DevTools
4. **Components not rendering**: Check console for errors

## 📚 Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Vite Documentation](https://vitejs.dev)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -m 'Add new feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Submit pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💬 Support

For support, email support@learnhub.com or open an issue on GitHub.

## 🎓 Learning Resources

This project demonstrates:
- React best practices
- State management with Redux
- API integration patterns
- Responsive design
- Component composition
- Authentication flows
- Protected routes
- Dark mode implementation
- Tailwind CSS mastery
- Production-ready architecture

---

**Made with ❤️ for educators and learners**
