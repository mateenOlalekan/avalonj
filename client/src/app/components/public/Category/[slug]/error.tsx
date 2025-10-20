'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  useEffect(() => {
    console.error('Category page error:', error)
  }, [error])

  return (
    <div className="p-5 text-center">
      <h1 className="text-2xl font-bold text-red-600 mb-2">
        Oops! Something went wrong 😢
      </h1>
      <p className="text-gray-600 mb-4">
        We couldn’t load the products for this category. Please try again.
      </p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
      >
        Retry
      </button>
    </div>
  )
}
