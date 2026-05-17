import React from 'react'
import { motion } from 'framer-motion'
import { HiStar, HiUsers } from 'react-icons/hi'
import { formatPrice, calculateDiscount } from '../../utils'

/**
 * CourseCard Component
 * Displays a course with thumbnail, details, and action buttons
 */
const CourseCard = ({ course, onDemoClick, onBuyClick }) => {
  const discountPercentage = calculateDiscount(course.price, course.discountedPrice)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-card hover:shadow-card-lg transition-shadow group"
    >
      {/* Image Container */}
      <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-slate-800 dark:to-slate-700 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {course.isFree && (
          <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Free
          </span>
        )}
        {discountPercentage > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            {discountPercentage}% OFF
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category & Rating */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase">
            {course.category}
          </span>
          <div className="flex items-center gap-1">
            <HiStar className="text-yellow-400" size={16} />
            <span className="text-sm font-semibold">{course.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-lg text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary-600 transition-colors">
          {course.title}
        </h3>

        {/* Instructor */}
        <p className="text-sm text-slate-600 dark:text-slate-400">{course.instructor}</p>

        {/* Description */}
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
          {course.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
            <HiUsers size={16} />
            <span>{course.totalStudents.toLocaleString()}</span>
          </div>
          <span className="text-sm text-slate-600 dark:text-slate-400">{course.level}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {course.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price & Buttons */}
        <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            {course.discountedPrice > 0 ? (
              <>
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  {formatPrice(course.discountedPrice)}
                </span>
                <span className="text-sm text-slate-400 line-through">
                  {formatPrice(course.price)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-green-600">FREE</span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={onDemoClick}
              className="flex-1 px-3 py-2 rounded-lg border border-primary-500 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-slate-800 transition-colors text-sm font-semibold"
            >
              Demo
            </button>
            <button
              onClick={onBuyClick}
              className="flex-1 px-3 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors text-sm font-semibold"
            >
              {course.isFree ? 'Enroll' : 'Buy Now'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CourseCard
