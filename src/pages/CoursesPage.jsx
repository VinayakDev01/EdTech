import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiAdjustments, HiSearch } from 'react-icons/hi'
import CourseCard from '../components/cards/CourseCard'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { MOCK_COURSES, COURSE_CATEGORIES } from '../constants'

const CoursesPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(10000)
  const [showFilters, setShowFilters] = useState(false)

  const filteredCourses = MOCK_COURSES.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || course.category === selectedCategory
    const matchesPrice = course.discountedPrice >= minPrice && course.discountedPrice <= maxPrice
    return matchesSearch && matchesCategory && matchesPrice
  })

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Explore Our Courses
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Find the perfect course to start your learning journey
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <HiSearch className="absolute left-4 top-3.5 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${
              showFilters ? 'block' : 'hidden'
            } lg:block lg:sticky lg:top-24 h-fit bg-white dark:bg-slate-900 rounded-lg p-6 shadow-card`}
          >
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="text-2xl">
                ×
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-8">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Category</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === null
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  All Categories
                </button>
                {COURSE_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                      selectedCategory === category.id
                        ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-8">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Price Range</h4>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex gap-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    ₹{minPrice.toLocaleString()}
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">-</span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    ₹{maxPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Reset Button */}
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                setSelectedCategory(null)
                setMinPrice(0)
                setMaxPrice(10000)
              }}
            >
              Reset Filters
            </Button>
          </motion.div>

          {/* Courses Grid */}
          <div className="lg:col-span-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden mb-6 flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-lg shadow-card"
            >
              <HiAdjustments size={20} />
              Filters
            </button>

            {/* Results Count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 text-sm text-slate-600 dark:text-slate-400"
            >
              Showing {filteredCourses.length} of {MOCK_COURSES.length} courses
            </motion.div>

            {/* Courses Grid */}
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onDemoClick={() => console.log('Demo:', course.id)}
                    onBuyClick={() => console.log('Buy:', course.id)}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-4">
                  No courses found
                </p>
                <Button onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory(null)
                }}>
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoursesPage
