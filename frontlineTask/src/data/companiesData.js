export const companiesData = [
  {
    id: 1,
    name: "Tech Innovations Inc",
    industry: "Technology",
    location: "San Francisco, CA",
    employees: 1250,
    founded: 2010,
    revenue: "$50M"
  },
  {
    id: 2,
    name: "GreenEnergy Solutions",
    industry: "Renewable Energy",
    location: "Portland, OR",
    employees: 450,
    founded: 2015,
    revenue: "$15M"
  },
  {
    id: 3,
    name: "HealthCare Plus",
    industry: "Healthcare",
    location: "Boston, MA",
    employees: 800,
    founded: 2008,
    revenue: "$30M"
  },
  {
    id: 4,
    name: "FinanceHub Global",
    industry: "Finance",
    location: "New York, NY",
    employees: 2100,
    founded: 2005,
    revenue: "$120M"
  },
  {
    id: 5,
    name: "E-Commerce Express",
    industry: "E-Commerce",
    location: "Seattle, WA",
    employees: 650,
    founded: 2012,
    revenue: "$40M"
  },
  {
    id: 6,
    name: "CloudBase Systems",
    industry: "Technology",
    location: "San Francisco, CA",
    employees: 920,
    founded: 2014,
    revenue: "$45M"
  },
  {
    id: 7,
    name: "Marketing Genius Co",
    industry: "Marketing",
    location: "Los Angeles, CA",
    employees: 280,
    founded: 2016,
    revenue: "$12M"
  },
  {
    id: 8,
    name: "Logistics Pro",
    industry: "Logistics",
    location: "Atlanta, GA",
    employees: 1100,
    employees: 1100,
    founded: 2009,
    revenue: "$55M"
  },
  {
    id: 9,
    name: "Design Studio Creative",
    industry: "Design",
    location: "New York, NY",
    employees: 150,
    founded: 2018,
    revenue: "$8M"
  },
  {
    id: 10,
    name: "Manufacturing Giant Ltd",
    industry: "Manufacturing",
    location: "Detroit, MI",
    employees: 3200,
    founded: 1995,
    revenue: "$200M"
  },
  {
    id: 11,
    name: "AgriTech Innovations",
    industry: "Agriculture",
    location: "Des Moines, IA",
    employees: 380,
    founded: 2017,
    revenue: "$18M"
  },
  {
    id: 12,
    name: "Entertainment Media",
    industry: "Entertainment",
    location: "Los Angeles, CA",
    employees: 520,
    founded: 2010,
    revenue: "$35M "
  },
];

export const fetchCompanies = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(companiesData);
    }, 1000); 
  });
};
