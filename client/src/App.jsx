// import React from 'react'
// import { Route, Routes } from 'react-router-dom';
// import Home from './pages/Home';
// import NotFound from './pages/NotFound';

// const App = () => {
//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </>
//   )
// }

// export default App

import React from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";

const App = () => {
  return (
    <Routes>
      {/* Landing Page */}
      <Route
        path="/"
        element={<Home />}
      />

      {/* Chat Page */}
      <Route
        path="/chat/:chatId"
        element={<Home />}
      />

      {/* Redirect */}
      <Route
        path="*"
        element={
          <Navigate to="/" />
        }
      />
    </Routes>
  );
};

export default App;