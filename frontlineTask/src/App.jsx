import { createContext, useEffect, useState } from 'react';
import CompaniesDirectory from './comonents/CompaniesDirectory';
import { fetchCompanies } from './data/companiesData';

export const contextData = createContext();

function App() {

   const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchCompanies();
        setCompanies(data);
        setError(null);
      } catch (err) {
        setError("Failed to load companies data...");
        setCompanies([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);


  return (
    <div>
      <contextData.Provider value={[companies,loading,error]}>
        <CompaniesDirectory />
      </contextData.Provider>
    </div>
  );
}

export default App;
