import React from "react";
function CompaniesProfiles({
  searchTerm,
  setSearchTerm,
  selectedIndustry,
  setSelectedIndustry,
  selectedLocation,
  setSelectedLocation,
  setSortBy,
  sortBy,
  sortOrder,
  setSortOrder,
  currentPage,
  setCurrentPage,
  industries,
  locations,
  filteredAndSortedCompanies,
  totalPages,
  startIndex,
  itemsPerPage,
  paginatedCompanies,
  toggleSortOrder,
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Companies Directory
          </h1>
          <p className="text-gray-600 text-lg">
            Explore companies across various industries
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Search Companies
            </label>
            <input
              type="text"
              placeholder="Search by name, industry, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Industry
              </label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
              >
                <option value="">All Industries</option>
                {industries.map(
                  (industry) =>
                    industry && (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    )
                )}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
              >
                <option value="">All Locations</option>
                {locations.map(
                  (location) =>
                    location && (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    )
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Sort By
              </label>
              <div className="flex gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                >
                  <option value="name">Company Name</option>
                  <option value="industry">Industry</option>
                  <option value="employees">Employees</option>
                  <option value="founded">Founded</option>
                </select>
                <button
                  onClick={toggleSortOrder}
                  className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 hover:bg-gray-200 transition font-semibold text-gray-700"
                  title={`Sort ${
                    sortOrder === "asc" ? "Descending" : "Ascending"
                  }`}
                >
                  {sortOrder === "asc" ? "↑" : "↓"}
                </button>
              </div>
            </div>
          </div>
          <div>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedIndustry("");
                setSelectedLocation("");
                setSortBy("name");
                setSortOrder("asc");
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition font-semibold"
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div className="text-gray-600 mb-4 text-sm md:text-base">
          Showing{" "}
          <span className="font-semibold text-gray-800">{startIndex + 1}</span>{" "}
          to{' '}
          <span className="font-semibold text-gray-800">
            {Math.min(
              startIndex + itemsPerPage,
              filteredAndSortedCompanies.length
            )}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-800">
            {filteredAndSortedCompanies.length}
          </span>{" "}
          companies
        </div>

        {paginatedCompanies.length > 0 ? (
          <>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-indigo-300 to-blue-300 text-white">
                      <th className="px-6 py-4 text-left font-semibold">
                        Company Name
                      </th>
                      <th className="px-6 py-4 text-left font-semibold">
                        Industry
                      </th>
                      <th className="px-6 py-4 text-left font-semibold">
                        Location
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Employees
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Founded
                      </th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Revenue
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedCompanies.map((company, index) => (
                      <tr
                        key={company.id}
                        className={`border-t border-gray-200 hover:bg-gray-50 transition ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="px-6 py-4 font-semibold text-gray-800">
                          {company.name}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          <span className="bg-blue-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                            {company.industry}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {company.location}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-700 font-medium">
                          {company.employees.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-700 font-medium">
                          {company.founded}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-800 font-semibold">
                          {company.revenue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 flex-wrap">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  First
                </button>
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Previous
                </button>

                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-4 py-2 rounded-lg font-semibold transition ${
                          currentPage === page
                            ? "bg-green-600 text-white"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Next
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Last
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No Companies Found
            </h3>
            <p className="text-gray-600">
              Try adjusting your filters or search terms to find companies.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedIndustry("");
                setSelectedLocation("");
              }}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CompaniesProfiles