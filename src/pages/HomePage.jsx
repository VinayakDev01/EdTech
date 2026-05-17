import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiArrowRight,
  HiUsers,
  HiAcademicCap,
  HiClock,
  HiStar,
  HiCheckCircle,
} from 'react-icons/hi'
import CourseCard from '../components/cards/CourseCard'
import Button from '../components/ui/Button'
import { MOCK_COURSES } from '../constants/mockData'
import { ROUTES, COURSE_CATEGORIES, PRICING_PLANS } from '../constants'
import { formatPrice } from '../utils'

const HomePage = () => {
  const [email, setEmail] = useState('')

  const stats = [
    { label: 'Total Students', value: '500K+' },
    { label: 'Courses', value: '100+' },
    { label: 'Mock Tests', value: '1000+' },
    { label: 'Interview Questions', value: '5000+' },
  ]

  const features = [
    {
      icon: HiClock,
      title: 'Lifetime Access',
      description: 'Learn at your own pace with lifetime access to all course materials',
    },
    {
      icon: HiUsers,
      title: 'Mock Interviews',
      description: 'Practice with experienced mentors and get personalized feedback',
    },
    {
      icon: HiCheckCircle,
      title: 'Real Projects',
      description: 'Build real-world projects to strengthen your portfolio',
    },
    {
      icon: HiAcademicCap,
      title: 'Certificates',
      description: 'Get recognized certificates upon course completion',
    },
  ]

  const testimonials = [
    {
      name: 'Rahul Kumar',
      role: 'Software Engineer at Google',
      image: 'https://via.placeholder.com/100',
      message: 'LearnHub helped me master React and land my dream job at Google!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Full Stack Developer',
      image: 'https://via.placeholder.com/100',
      message:
        'The MERN stack course was comprehensive and practical. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Arjun Singh',
      role: 'Product Manager at Microsoft',
      image: 'https://via.placeholder.com/100',
      message: 'Great instructors and well-structured courses. Worth every penny!',
      rating: 4,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[90vh] bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 flex items-center relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200 dark:bg-primary-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-secondary-200 dark:bg-secondary-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
              Learn from the
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                {' '}
                Best
              </span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Master web development, DSA, system design, and interview preparation with industry experts. Start your journey to success today!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to={ROUTES.COURSES}>
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Courses <HiArrowRight className="inline-block ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Watch Demo
              </Button>
            </div>

            {/* Trusted By */}
            <div className="pt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 ring-2 ring-white dark:ring-slate-950"
                  ></div>
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Trusted by <span className="font-bold">500K+</span> students
              </p>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-full aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl overflow-hidden">
              <img
                src="https://via.placeholder.com/500x500?text=Hero+Image"
                alt="Hero"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-lg"
              >
                <p className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {stat.value}
                </p>
                <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Featured Courses
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Start learning with our most popular and highly-rated courses
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_COURSES.slice(0, 6).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onDemoClick={() => console.log('Demo:', course.id)}
                onBuyClick={() => console.log('Buy:', course.id)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to={ROUTES.COURSES}>
              <Button variant="secondary" size="lg">
                View All Courses <HiArrowRight className="inline-block ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Explore Categories
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Learn from a wide variety of topics
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {COURSE_CATEGORIES.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-slate-50 dark:bg-slate-800 rounded-lg text-center hover:bg-primary-100 dark:hover:bg-slate-700 cursor-pointer transition-colors"
              >
                <p className="text-3xl mb-2">📚</p>
                <p className="font-semibold text-slate-900 dark:text-white">{category.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose LearnHub?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Everything you need for success
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 rounded-lg">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Student Testimonials
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Success stories from our learners
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <HiStar key={i} className="text-yellow-400" size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300">{testimonial.message}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Choose the plan that's right for you
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 rounded-lg ${
                  plan.popular
                    ? 'bg-gradient-to-br from-primary-600 to-secondary-600 text-white scale-105 shadow-lg'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {plan.popular && (
                  <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full mb-4">
                    POPULAR
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{formatPrice(plan.price)}</span>
                  <span className="text-sm opacity-75 ml-2">/lifetime</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <HiCheckCircle className="flex-shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  size="lg"
                  className="w-full"
                  variant={plan.popular ? 'ghost' : 'primary'}
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-900 dark:to-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg opacity-90 mb-8">
              Get the latest courses, tips, and learning resources delivered to your inbox
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button size="lg" variant="ghost" className="whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
