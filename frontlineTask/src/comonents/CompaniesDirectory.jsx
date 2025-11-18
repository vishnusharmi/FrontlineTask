import { useState, useEffect, useMemo, useContext } from 'react';
import { contextData } from '../App';
import CompaniesProfiles from './CompaniesProfiles';
import LoadingError from './LoadingError';

function CompaniesDirectory() {
    const [companies,loading,error] = useContext(contextData);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const industries = useMemo(() => {
    return ['', ...new Set(companies.map(c => c.industry))];
  }, [companies]);

  const locations = useMemo(() => {
    return ['', ...new Set(companies.map(c => c.location))];
  }, [companies]);

  const filteredAndSortedCompanies = useMemo(() => { 
    let filtered = companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           company.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIndustry = !selectedIndustry || company.industry === selectedIndustry;
      const matchesLocation = !selectedLocation || company.location === selectedLocation;
      
      return matchesSearch && matchesIndustry && matchesLocation;
    });

    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === "name") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [companies, searchTerm, selectedIndustry, selectedLocation, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredAndSortedCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCompanies = filteredAndSortedCompanies.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedIndustry, selectedLocation, sortBy, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };


  return (
    <div>
      {loading || error ? (
        <LoadingError loading={loading} error={error} />
      ) : (
        <CompaniesProfiles
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedIndustry={selectedIndustry}
          setSelectedIndustry={setSelectedIndustry}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          setSortBy={setSortBy}
          sortBy={sortBy}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          industries={industries}
          locations={locations}
          filteredAndSortedCompanies={filteredAndSortedCompanies}
          totalPages={totalPages}
          startIndex={startIndex}
          itemsPerPage={itemsPerPage}
          paginatedCompanies={paginatedCompanies}
          toggleSortOrder={toggleSortOrder}
        />
      )}
    </div>
  );
}

export default CompaniesDirectory;