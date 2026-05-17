# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
```bash
cp .env.example .env
```

### 3. Start Development Server
```bash
npm run dev
```

✅ Open `http://localhost:3000` in your browser

---

## 📚 What's Included

✅ Complete React + Vite setup
✅ Tailwind CSS for styling
✅ Redux Toolkit for state management
✅ React Router for navigation
✅ 15+ pre-built pages and components
✅ Mock data for development
✅ Authentication system ready
✅ API integration structure
✅ Dark/Light mode support
✅ Mobile responsive design
✅ Production-ready code

---

## 🏗️ Project Structure

```
src/
├── components/        # Reusable components
├── pages/            # Page components
├── redux/            # State management
├── services/         # API services
├── hooks/            # Custom hooks
├── utils/            # Utility functions
├── constants/        # Constants & mock data
├── styles/           # Global styles
└── routes/           # Route protection
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `App.jsx` | Main application component |
| `src/redux/store.js` | Redux store configuration |
| `src/services/api.js` | Axios instance & interceptors |
| `tailwind.config.js` | Tailwind CSS configuration |
| `vite.config.js` | Vite build configuration |

---

## 📖 Available Pages

### Public Pages
- `/` - Homepage
- `/login` - Login page
- `/signup` - Signup page
- `/courses` - All courses
- `/tutorials` - Learning tutorials
- `/interview-prep` - Interview questions
- `/mock-tests` - Mock tests

### Dashboard (Protected)
- `/dashboard` - Dashboard overview
- `/dashboard/my-courses` - Enrolled courses
- `/dashboard/tests` - Test history
- `/dashboard/settings` - Account settings

### Admin (Admin Only)
- `/admin` - Admin dashboard

---

## 🔐 Authentication

Mock credentials for testing:
```
Email: demo@example.com
Password: password123
Role: student
```

Or create a new account by signing up.

---

## 🎨 Customization

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Update Brand Name
Search for "LearnHub" and replace with your brand name.

### Modify Logo
Replace `src/assets/logo.svg` with your logo.

---

## 📦 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
```

---

## 🔗 API Integration

Update API endpoint in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

See `SETUP_GUIDE.md` for complete backend setup instructions.

---

## 🐛 Debugging

- **Redux DevTools**: Install browser extension for Redux debugging
- **React DevTools**: Install browser extension for React debugging
- **Network Tab**: Check API calls and responses
- **Console**: View error messages and logs

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

Test responsiveness with browser dev tools.

---

## 🎯 Next Steps

1. [ ] Read `README.md` for detailed documentation
2. [ ] Read `SETUP_GUIDE.md` for backend integration
3. [ ] Customize brand colors and logo
4. [ ] Set up backend API
5. [ ] Configure authentication
6. [ ] Deploy to production

---

## 💡 Tips & Tricks

- Use Redux DevTools for state debugging
- Check console for helpful error messages
- Mock data is in `src/constants/mockData.js`
- All components are in `src/components/`
- Reusable hooks are in `src/hooks/`
- Utility functions are in `src/utils/`

---

## 🆘 Need Help?

Check these resources:
- [README.md](./README.md) - Full documentation
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Backend setup
- [React Docs](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Tailwind CSS](https://tailwindcss.com)

---

## 📝 License

MIT License - Feel free to use for commercial projects

---

**Happy Learning! 🎓**
