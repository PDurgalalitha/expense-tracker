// import { useState } from 'react'

// import './App.css'

// function App() {


//   return (
//     <>
      
//     </>
//   )
// }

// export default App


import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import ProtectedRoute from "./utils/protectedRoute";
import { Provider } from "react-redux";
import { store } from "./store";

const Dashboard = lazy(() => import("./pages/dashboard"));
const Home = lazy(() => import("./pages/home"));
const Auth = lazy(() => import("./pages/auth"));
const NotFound = lazy(() => import("./pages/notFound"));

export default function App() {
  const isAuthenticated = localStorage.getItem("isLogged") || false
  console.log("isAuthenticated", isAuthenticated)
  return (
    <Provider store={store}>

    <BrowserRouter>
     <Suspense fallback={<div className="loading-screen">Loading...</div>}>
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Auth />} />
            <Route element={<ProtectedRoute isAuthenticated={isAuthenticated}/>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/home" element={<Home />} />

            </Route>
            <Route path="*" element={<NotFound />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
    </Provider>
  );
}
