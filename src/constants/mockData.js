/**
 * Mock data for courses, tutorials, mock tests, and interview questions
 */

export const MOCK_COURSES = [
  {
    id: 1,
    title: 'React.js Mastery - Complete Guide',
    description: 'Learn React from basics to advanced concepts with real-world projects',
    instructor: 'John Doe',
    category: 'react',
    price: 2999,
    discountedPrice: 1499,
    rating: 4.8,
    totalStudents: 45000,
    image: 'https://via.placeholder.com/300x200?text=React+Course',
    level: 'Intermediate',
    duration: '40 hours',
    lessons: 120,
    isFree: false,
    tags: ['React', 'JavaScript', 'Web Development'],
    description_long:
      'Complete course covering React fundamentals, hooks, state management, and advanced patterns.',
  },
  {
    id: 2,
    title: 'MERN Stack Complete Course',
    description: 'Build full-stack applications with MongoDB, Express, React, and Node.js',
    instructor: 'Jane Smith',
    category: 'mern',
    price: 3499,
    discountedPrice: 1799,
    rating: 4.9,
    totalStudents: 38000,
    image: 'https://via.placeholder.com/300x200?text=MERN+Stack',
    level: 'Advanced',
    duration: '60 hours',
    lessons: 180,
    isFree: false,
    tags: ['MERN', 'Full Stack', 'JavaScript'],
  },
  {
    id: 3,
    title: 'Data Structures & Algorithms',
    description: 'Master DSA for coding interviews and competitive programming',
    instructor: 'Mike Johnson',
    category: 'dsa',
    price: 2499,
    discountedPrice: 999,
    rating: 4.7,
    totalStudents: 52000,
    image: 'https://via.placeholder.com/300x200?text=DSA',
    level: 'Beginner',
    duration: '50 hours',
    lessons: 150,
    isFree: false,
    tags: ['DSA', 'Programming', 'Algorithms'],
  },
  {
    id: 4,
    title: 'System Design for Interviews',
    description: 'Learn to design scalable systems and ace system design interviews',
    instructor: 'Sarah Williams',
    category: 'system-design',
    price: 1999,
    discountedPrice: 999,
    rating: 4.6,
    totalStudents: 28000,
    image: 'https://via.placeholder.com/300x200?text=System+Design',
    level: 'Advanced',
    duration: '35 hours',
    lessons: 90,
    isFree: false,
    tags: ['System Design', 'Architecture', 'Scalability'],
  },
  {
    id: 5,
    title: 'Node.js Backend Development',
    description: 'Build robust backend applications with Node.js and Express',
    instructor: 'Tom Brown',
    category: 'nodejs',
    price: 2299,
    discountedPrice: 1199,
    rating: 4.8,
    totalStudents: 35000,
    image: 'https://via.placeholder.com/300x200?text=Node.js',
    level: 'Intermediate',
    duration: '45 hours',
    lessons: 140,
    isFree: false,
    tags: ['Node.js', 'Backend', 'Express'],
  },
  {
    id: 6,
    title: 'Web Development Fundamentals',
    description: 'Start your web development journey with HTML, CSS, and JavaScript',
    instructor: 'Lisa Anderson',
    category: 'web-dev',
    price: 1499,
    discountedPrice: 0,
    rating: 4.5,
    totalStudents: 65000,
    image: 'https://via.placeholder.com/300x200?text=Web+Dev',
    level: 'Beginner',
    duration: '30 hours',
    lessons: 100,
    isFree: true,
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const MOCK_TUTORIALS = [
  {
    id: 1,
    title: 'React Hooks Explained',
    category: 'react',
    author: 'John Doe',
    content: `
# React Hooks Explained

## Introduction
React Hooks are functions that let you "hook into" React features from function components.

## useState Hook
The useState hook allows you to add state to functional components.

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect Hook
The useEffect hook lets you perform side effects in function components.

\`\`\`javascript
useEffect(() => {
  // Side effect code here
}, [dependencies]);
\`\`\`

## Best Practices
1. Only call Hooks at the top level
2. Only call Hooks from React functions
3. Use the ESLint plugin
    `,
    readingTime: 5,
    views: 15000,
    isFree: true,
    isPremium: false,
    tags: ['React', 'Hooks', 'JavaScript'],
  },
  {
    id: 2,
    title: 'Advanced Redux Patterns',
    category: 'react',
    author: 'Jane Smith',
    content: `
# Advanced Redux Patterns

## Redux Middleware
Middleware is code that intercepts actions before they reach reducers.

## Redux Thunk
Redux Thunk allows you to write action creators that return a function instead of an object.

## Best Practices
1. Keep your reducers pure
2. Normalize your state shape
3. Use selector functions
    `,
    readingTime: 8,
    views: 8000,
    isFree: false,
    isPremium: true,
    tags: ['Redux', 'State Management'],
  },
]

export const MOCK_INTERVIEW_QUESTIONS = [
  {
    id: 1,
    category: 'react',
    difficulty: 'Beginner',
    question: 'What is React?',
    answer:
      'React is a JavaScript library for building user interfaces with reusable components and efficient rendering.',
    isFree: true,
    views: 50000,
    tags: ['React', 'Basics'],
  },
  {
    id: 2,
    category: 'react',
    difficulty: 'Intermediate',
    question: 'Explain the Virtual DOM in React',
    answer:
      'The Virtual DOM is an in-memory representation of the real DOM. React uses it to optimize rendering by comparing it with the actual DOM.',
    isFree: true,
    views: 35000,
    tags: ['React', 'Performance'],
  },
  {
    id: 3,
    category: 'react',
    difficulty: 'Advanced',
    question: 'How do you optimize performance in React?',
    answer:
      'You can optimize React performance using React.memo, useMemo, useCallback, code splitting, lazy loading, and proper key usage in lists.',
    isFree: false,
    views: 12000,
    tags: ['React', 'Optimization'],
  },
  {
    id: 4,
    category: 'nodejs',
    difficulty: 'Beginner',
    question: 'What is Node.js?',
    answer:
      'Node.js is a JavaScript runtime built on Chrome\'s V8 engine that allows you to run JavaScript on the server side.',
    isFree: true,
    views: 45000,
    tags: ['Node.js', 'Basics'],
  },
  {
    id: 5,
    category: 'nodejs',
    difficulty: 'Intermediate',
    question: 'Explain middleware in Express',
    answer:
      'Middleware in Express are functions that have access to the request and response objects. They can modify these objects or end the request-response cycle.',
    isFree: true,
    views: 28000,
    tags: ['Express', 'Middleware'],
  },
]

export const MOCK_MOCK_TESTS = [
  {
    id: 1,
    title: 'React Basics Quiz',
    description: 'Test your knowledge of React fundamentals',
    category: 'react',
    level: 'Beginner',
    duration: 30,
    totalQuestions: 20,
    passingScore: 60,
    totalAttempts: 5000,
    avgScore: 72,
    image: 'https://via.placeholder.com/300x200?text=React+Quiz',
    isPaid: false,
  },
  {
    id: 2,
    title: 'JavaScript Advanced Concepts',
    description: 'Challenge yourself with advanced JavaScript concepts',
    category: 'javascript',
    level: 'Advanced',
    duration: 60,
    totalQuestions: 50,
    passingScore: 70,
    totalAttempts: 3000,
    avgScore: 58,
    image: 'https://via.placeholder.com/300x200?text=JS+Advanced',
    isPaid: true,
  },
  {
    id: 3,
    title: 'DSA Coding Challenge',
    description: 'Solve real-world DSA problems',
    category: 'dsa',
    level: 'Advanced',
    duration: 90,
    totalQuestions: 15,
    passingScore: 65,
    totalAttempts: 4200,
    avgScore: 55,
    image: 'https://via.placeholder.com/300x200?text=DSA',
    isPaid: true,
  },
]

export const MOCK_USER_DATA = {
  id: 1,
  name: 'John Student',
  email: 'john@example.com',
  role: 'student',
  profileImage: 'https://via.placeholder.com/150',
  bio: 'Passionate about learning and coding',
  joinedDate: '2023-01-15',
  totalCoursesEnrolled: 5,
  totalCourseCompleted: 2,
  totalTestsAttempted: 15,
  averageTestScore: 78,
}

export default {
  MOCK_COURSES,
  MOCK_TUTORIALS,
  MOCK_INTERVIEW_QUESTIONS,
  MOCK_MOCK_TESTS,
  MOCK_USER_DATA,
}
