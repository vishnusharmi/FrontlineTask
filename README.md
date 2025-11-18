# FrontlineTask# Companies Directory - Frontend Application

A fully responsive, production-ready React-based Companies Directory web application built with **React 19**, **Tailwind CSS**, and **Context API** for state management. Features advanced filtering, sorting, and pagination with a clean component architecture.

## 🎯 Features Implemented

### Core Requirements ✅
- **Responsive UI** - Fully responsive design works perfectly on mobile, tablet, and desktop
- **Company List Display** - Beautiful card layout with company details
- **Filter Controls** - Filter by industry and location with dynamic dropdowns
- **Search Functionality** - Real-time search across company names, industries, and locations
- **Loading States** - Animated loading spinner with professional UX
- **Error Handling** - Graceful error handling with retry button
- **State Management** - React Hooks + Context API for efficient state handling

### Bonus Features ✅
- **Pagination** - Navigate through companies (6 items per page) with First/Previous/Next/Last buttons and page selection
- **Sorting** - Sort by name, industry, employees, or founded year with ascending/descending toggle
- **Advanced Filtering** - Search and dropdowns work together for refined results
- **Tailwind CSS** - Modern utility-first styling with beautiful gradients and animations

## 🏗️ Project Architecture

```
src/
├── comonents/
│   ├── CompaniesDirectory.jsx      # Main container component
│   │   └── Handles: filtering, sorting, pagination logic
│   │   └── Uses Context API to manage data
│   │   └── Passes props to child components
│   │
│   ├── CompaniesProfiles.jsx       # Display component
│   │   └── Renders: search bar, filters, sort controls, company cards
│   │   └── Handles: all UI rendering and user interactions
│   │   └── Receives: all props from CompaniesDirectory
│   │
│   └── LoadingError.jsx            # State management component
│       └── Displays: loading spinner and error messages
│       └── Shows: retry button on errors
│
├── data/
│   └── companiesData.js            # Mock data service
│       └── Contains: 12 sample companies
│       └── Exports: companiesData array and fetchCompanies() function
│
├── App.jsx                         # Root component with Context Provider
│   └── Data fetching logic
│   └── Context creation
│   └── Provides data to entire app
│
├── App.css                         # Application styles (Tailwind used)
├── index.css                       # Tailwind CSS directives
└── main.jsx                        # React app entry point
```

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Application will start at `http://localhost:5173`

### Production Build
```bash
npm run build
```

## 🔄 Component Data Flow

```
App.jsx (Data Fetching + Context Provider)
    ↓
CompaniesDirectory.jsx (Logic Layer)
    ├── Filtering logic
    ├── Sorting logic
    └── Pagination logic
    ↓
CompaniesProfiles.jsx (UI Layer)
    └── Search bar
    └── Filter dropdowns
    └── Sort controls
    └── Company cards
    └── Pagination buttons
    ↓
LoadingError.jsx (State Display)
    ├── Loading spinner
    └── Error messages
```

## 📱 Features in Detail

### Search Bar
- Real-time search across:
  - Company names
  - Industries
  - Locations
- Instant filtering with visual feedback

### Filters
- **Industry Filter** - Dynamic dropdown populated from data
- **Location Filter** - Dynamic dropdown populated from data
- Work in combination with search for refined results

### Sorting
- Sort by: **Name**, **Industry**, **Employees**, **Founded Year**
- Toggle: **Ascending ↑** or **Descending ↓**
- Visual indicator for current sort

### Pagination
- 6 companies per page (configurable)
- Navigation: First | Previous | Page Numbers | Next | Last
- Results counter showing current range

### Loading & Error States
- Smooth loading spinner with message
- Professional error screen with retry button
- Proper state handling
