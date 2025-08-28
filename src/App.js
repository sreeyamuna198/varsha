// // import React, { useState } from 'react';
// // import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// // import { BsWallet, BsGraphUp, BsPiggyBank, BsGraphDown, BsCreditCard, BsShield, BsBell } from 'react-icons/bs';
// // import { BiTransfer } from 'react-icons/bi';
// // import Navbar from './components/Navbar';
// // import Login from './components/Login';
// // import Dashboard from './components/Dashboard';
// // import AccountDetails from './components/AccountDetails';
// // import Transactions from './components/Transactions';
// // import Transfer from './components/Transfer';
// // import Profile from './components/Profile';
// // import AccountsPage from './components/AccountsPage'; // make sure this file exists and exports properly
// // import Sidebar from './components/Sidebar';


// // function App() {
// //   const [isAuthenticated, setIsAuthenticated] = useState(() => {
// //     // Try to parse from localStorage or default to false
// //     const stored = localStorage.getItem('isAuthenticated');
// //     return stored ? JSON.parse(stored) : false;
// //   });

// //   const handleSetAuthenticated = (value) => {
// //     setIsAuthenticated(value);
// //     localStorage.setItem('isAuthenticated', JSON.stringify(value));
// //   };

// //   return (
    
// //     <Router>
// //       <Navbar setIsAuthenticated={handleSetAuthenticated} />

// //       <Routes>
// //         {/* Public Route */}
// //         <Route
// //           path="/"
// //           element={
// //             <Login
// //               key={isAuthenticated ? 'loggedin' : 'loggedout'}
// //               setIsAuthenticated={handleSetAuthenticated}
// //             />
// //           }
// //         />

// //         {/* Protected Routes */}
// //         <Route
// //           path="/dashboard"
// //           element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />}
// //         />
// //         <Route
// //           path="/account"
// //           element={isAuthenticated ? <AccountDetails /> : <Navigate to="/" />}
// //         />
// //         <Route
// //           path="/transactions"
// //           element={isAuthenticated ? <Transactions /> : <Navigate to="/" />}
// //         />
// //         <Route
// //           path="/transfer"
// //           element={isAuthenticated ? <Transfer /> : <Navigate to="/" />}
// //         />
// //         <Route
// //           path="/profile"
// //           element={isAuthenticated ? <Profile /> : <Navigate to="/" />}
// //         />
// //         <Route
// //           path="/accountsPage"
// //           element={isAuthenticated ? <AccountsPage /> : <Navigate to="/" />}
// //         />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// import React, { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import AccountDetails from './components/AccountDetails';
// import Transactions from './components/Transactions';
// import Transfer from './components/Transfer';
// import Profile from './components/Profile';
// import AccountsPage from './components/AccountsPage';
// import Sidebar from './components/Sidebar';

// function AppContent() {
//   const location = useLocation();
//   const [isAuthenticated, setIsAuthenticated] = useState(() => {
//     const stored = localStorage.getItem('isAuthenticated');
//     return stored ? JSON.parse(stored) : false;
//   });

//   const handleSetAuthenticated = (value) => {
//     setIsAuthenticated(value);
//     localStorage.setItem('isAuthenticated', JSON.stringify(value));
//   };

//   // Determine if sidebar should be shown (hide on login page)
//   const showSidebar = isAuthenticated && location.pathname !== '/';
  
//   return (
//     <>
//       <Navbar setIsAuthenticated={handleSetAuthenticated} />
//       {showSidebar && <Sidebar />}

//       <div
//         style={{
//           marginLeft: showSidebar ? 280 : 0,
//           padding: 20,
//           transition: 'margin-left 0.3s',
//         }}
//       >
//         <Routes>
//           <Route
//             path="/"
//             element={<Login key={isAuthenticated ? 'loggedin' : 'loggedout'} setIsAuthenticated={handleSetAuthenticated} />}
//           />

//           <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} />
//           <Route path="/account" element={isAuthenticated ? <AccountDetails /> : <Navigate to="/" />} />
//           <Route path="/transactions" element={isAuthenticated ? <Transactions /> : <Navigate to="/" />} />
//           <Route path="/transfer" element={isAuthenticated ? <Transfer /> : <Navigate to="/" />} />
//           <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/" />} />
//           <Route path="/accountsPage" element={isAuthenticated ? <AccountsPage /> : <Navigate to="/" />} />
//           {/* Add other protected routes here */}
//         </Routes>
//       </div>
//     </>
//   );
// }

// export default function App() {
//   return (
    
//     <Router>
//       <AppContent />
//     </Router>
//   );
// }


import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AccountDetails from './components/AccountDetails';
import Transactions from './components/Transactions';
import Transfer from './components/Transfer';
import Profile from './components/Profile';
import AccountsPage from './components/AccountsPage';
import Sidebar from './components/Sidebar';

function AppContent() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const stored = localStorage.getItem('isAuthenticated');
    return stored ? JSON.parse(stored) : false;
  });

  const handleSetAuthenticated = (value) => {
    setIsAuthenticated(value);
    localStorage.setItem('isAuthenticated', JSON.stringify(value));
  };

  // Hide navbar on login page ('/')
  const hideNavbar = location.pathname === '/';

  // Show sidebar only when authenticated and NOT on login page
  const showSidebar = isAuthenticated && !hideNavbar;

  return (
    <>
      {!hideNavbar && <Navbar setIsAuthenticated={handleSetAuthenticated} />}
      {showSidebar && <Sidebar />}

      <div
        style={{
          marginLeft: showSidebar ? 280 : 0,
          padding: 20,
          transition: 'margin-left 0.3s',
        }}
      >
        <Routes>
          <Route
            path="/"
            element={<Login key={isAuthenticated ? 'loggedin' : 'loggedout'} setIsAuthenticated={handleSetAuthenticated} />}
          />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} />
          <Route path="/account" element={isAuthenticated ? <AccountDetails /> : <Navigate to="/" />} />
          <Route path="/transactions" element={isAuthenticated ? <Transactions /> : <Navigate to="/" />} />
          <Route path="/transfer" element={isAuthenticated ? <Transfer /> : <Navigate to="/" />} />
          <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/" />} />
          <Route path="/accountsPage" element={isAuthenticated ? <AccountsPage /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
