# Setup and Configuration Guide

## Project Initialization

### Step 1: Install Dependencies
```bash
npm install
```

This installs all required packages including:
- React and React DOM
- Redux Toolkit and React-Redux
- React Router DOM
- Axios for API calls
- Tailwind CSS
- Framer Motion for animations
- React Hot Toast for notifications
- React Icons for icon set

### Step 2: Environment Configuration

Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Update the variables:
```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# App Configuration
VITE_APP_NAME=LearnHub
VITE_APP_VERSION=1.0.0
```

### Step 3: Start Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3000` with hot reload enabled.

---

## Backend Setup Requirements

To fully utilize this EdTech platform, you need to set up a backend API. Here's what's required:

### Required Backend Endpoints

#### Authentication Endpoints
```
POST   /api/auth/login
POST   /api/auth/signup
POST   /api/auth/logout
POST   /api/auth/refresh-token
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
POST   /api/auth/verify-otp
GET    /api/auth/profile
PUT    /api/auth/profile
```

#### Course Endpoints
```
GET    /api/courses
GET    /api/courses/:id
GET    /api/courses/featured
GET    /api/courses/category/:category
GET    /api/courses/search
GET    /api/courses/my-courses
GET    /api/courses/:courseId/lessons
GET    /api/courses/:courseId/lessons/:lessonId
POST   /api/courses/:courseId/lessons/:lessonId/complete
GET    /api/courses/:courseId/progress
POST   /api/courses/:courseId/reviews
GET    /api/courses/:courseId/reviews
```

#### Payment Endpoints
```
POST   /api/payments/initiate
POST   /api/payments/verify
GET    /api/payments/history
GET    /api/payments/:paymentId
POST   /api/payments/apply-coupon
GET    /api/payments/:paymentId/invoice
GET    /api/payments/coupons
```

#### Mock Test Endpoints
```
GET    /api/mock-tests
GET    /api/mock-tests/:id
POST   /api/mock-tests/:id/start
POST   /api/mock-tests/:id/submit
GET    /api/mock-tests/:id/results
GET    /api/mock-tests/my-history
POST   /api/mock-tests/:id/progress
GET    /api/mock-tests/:id/leaderboard
GET    /api/mock-tests/:id/analysis
```

### Example Backend Stack
- **Node.js + Express** (Recommended)
- **MongoDB** for database
- **JWT** for authentication
- **Multer** for file uploads
- **Stripe/Razorpay** for payments

### Sample Backend Project Structure
```
backend/
├── config/
├── controllers/
├── models/
├── routes/
│   ├── auth.js
│   ├── courses.js
│   ├── payments.js
│   └── tests.js
├── middleware/
├── utils/
└── server.js
```

---

## Database Models

### User Model
```javascript
{
  id: UUID,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: Enum ['student', 'admin', 'instructor'],
  profileImage: URL,
  bio: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Course Model
```javascript
{
  id: UUID,
  title: String,
  description: String,
  instructor: ObjectId (User),
  category: String,
  price: Number,
  discountedPrice: Number,
  rating: Number,
  isFree: Boolean,
  lessons: [Lesson],
  students: [User],
  createdAt: Date,
  updatedAt: Date
}
```

### Payment Model
```javascript
{
  id: UUID,
  userId: ObjectId (User),
  courseIds: [UUID],
  amount: Number,
  paymentMethod: String,
  transactionId: String,
  status: Enum ['pending', 'completed', 'failed'],
  createdAt: Date
}
```

---

## Authentication Flow

### Login Flow
1. User submits credentials
2. Backend validates and generates JWT token
3. Token stored in localStorage
4. User redirected to dashboard
5. Subsequent API calls include token in Authorization header

### Protected API Calls
```javascript
// All API calls include Authorization header
Authorization: Bearer <token>
```

### Token Refresh
1. Frontend detects 401 response
2. Calls refresh-token endpoint
3. Gets new token
4. Retries original request
5. Updates token in localStorage

---

## Payment Integration

### Razorpay Integration
```javascript
// In checkout
const script = document.createElement('script');
script.src = 'https://checkout.razorpay.com/v1/checkout.js';
document.body.appendChild(script);
```

### Stripe Integration
```javascript
import { loadStripe } from '@stripe/js';
const stripe = await loadStripe('pk_test_...');
```

---

## Deployment Checklist

- [ ] Update `VITE_API_URL` to production API
- [ ] Build the project: `npm run build`
- [ ] Test production build: `npm run preview`
- [ ] Deploy to Vercel/Netlify
- [ ] Configure custom domain
- [ ] Set up SSL certificate
- [ ] Enable CORS on backend
- [ ] Set up environment variables on hosting
- [ ] Configure CDN for assets
- [ ] Set up error tracking (Sentry)
- [ ] Enable analytics
- [ ] Test all features

---

## Performance Optimization

### Code Splitting
```javascript
// Lazy load routes
const Dashboard = lazy(() => import('./pages/DashboardPage'))
```

### Image Optimization
- Use WebP format where possible
- Implement lazy loading
- Use appropriate image sizes

### Bundle Analysis
```bash
npm install -g vite-plugin-visualizer
```

---

## Testing

### Unit Testing
```bash
npm install --save-dev vitest
```

### Integration Testing
```bash
npm install --save-dev @testing-library/react
```

---

## Monitoring & Debugging

### Development Tools
- Redux DevTools extension for state debugging
- Browser DevTools for performance profiling
- Network tab to monitor API calls
- Console for error logs

### Production Monitoring
- Sentry for error tracking
- Google Analytics for user behavior
- Cloudflare for performance monitoring

---

## Security Best Practices

1. **HTTPS Only**: Always use HTTPS in production
2. **CORS Configuration**: Properly configure CORS headers
3. **JWT Validation**: Validate tokens on backend
4. **Input Sanitization**: Sanitize all user inputs
5. **Rate Limiting**: Implement rate limiting on API
6. **CSRF Protection**: Use CSRF tokens for form submissions
7. **Dependency Updates**: Keep dependencies updated
8. **Environment Variables**: Never commit sensitive data

---

## Troubleshooting

### Common Issues

**Issue**: API calls failing with CORS error
**Solution**: 
- Check CORS configuration in backend
- Verify `VITE_API_URL` is correct
- Check browser console for exact error

**Issue**: Authentication not persisting
**Solution**:
- Clear localStorage and try again
- Check if token is being saved correctly
- Verify JWT token expiry time

**Issue**: Dark mode not switching
**Solution**:
- Clear localStorage
- Check if document.documentElement has 'dark' class
- Verify Tailwind darkMode config

**Issue**: Components not rendering
**Solution**:
- Check browser console for errors
- Verify component imports are correct
- Check Redux DevTools for state issues

---

## Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit Guide](https://redux-toolkit.js.org)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Express.js Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)

---

## Next Steps

1. **Set up backend API** with Node.js/Express
2. **Create database models** for users, courses, payments
3. **Implement authentication** with JWT
4. **Set up payment gateway** (Razorpay/Stripe)
5. **Create admin dashboard** functionality
6. **Deploy to production**
7. **Set up monitoring** and logging
8. **Conduct security audit**

---

**Last Updated**: May 2026
**Version**: 1.0.0
