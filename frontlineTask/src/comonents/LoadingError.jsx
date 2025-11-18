import React from 'react'

function LoadingError({loading,error}) {
  return (
    <div>
      {loading && (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-lg font-semibold text-gray-700">
              Loading companies....
            </p>
          </div>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="text-center bg-white p-8 rounded-lg shadow-lg">
            <div className="text-red-600 text-4xl mb-4">Error</div>
            <p className="text-lg font-semibold text-gray-800">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoadingError