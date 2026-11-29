import { motion, AnimatePresence } from "framer-motion";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BudgetEstimator from "./pages/BudgetEstimator";
import SavedTrips from "./pages/SavedTrips";
import TripDetail from "./pages/TripDetail";
import TripPlanner from "./pages/TripPlanner";
import LoadingScreen from "./components/LoadingScreen";
import { useAuth } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

function App() {

  const PageWrapper = ({ children }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10" >
        {children}
      </motion.div>
    );
  };

  // Protect Routes
  const PrivateRoutes = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <LoadingScreen />;

    return user ? (
      <PageWrapper>{children}</PageWrapper>
    ) : (
      <Navigate to="/login" replace />
    );
  }

  // Public route if the user isnt logged in
  const PublicRoutes = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <LoadingScreen />;

    return user ? (
      <Navigate to="/dashboard" replace />
    ) : (
      <PageWrapper>{children}</PageWrapper>
    );
  }

  return (
    <BrowserRouter>

      {/* Handels messages with Toaster */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(15, 23, 42, 0.8)",
            color: "#fff",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)",
          },
        }}
      />

      <div className="min-h-screen bg-[#020203] text-gray-400 font-sans selection:bg-blue-600 selection:text-white overflow-hidden">
        <AnimatePresence mode="wait"> {/* To show animation all around the page*/}
          <Routes>
            {/* Handles home page */}
            <Route path="/" element={
              <PageWrapper>
                <Home />
              </PageWrapper>} />


            {/* Handles login page */}
            <Route path="/login" element={
              <PublicRoutes>
                <Login />
              </PublicRoutes>} />


            <Route path="/register" element={
              <PublicRoutes>
                <Register />
              </PublicRoutes>} />


            <Route path="/dashboard" element={
              <PrivateRoutes>
                <Dashboard />
              </PrivateRoutes>} />


            <Route path="/plan" element={
              <PrivateRoutes>
                <TripPlanner />
              </PrivateRoutes>} />


            <Route path="/budget" element={
              <PrivateRoutes>
                <BudgetEstimator />
              </PrivateRoutes>} />


            <Route path="/trips" element={
              <PrivateRoutes>
                <SavedTrips />
              </PrivateRoutes>} />


            <Route path="/trips/:id" element={
              <PrivateRoutes>
                <TripDetail />
              </PrivateRoutes>} />


            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}

export default App;


// DEVELOPEMENT FLOW :

// {/* <Home /> */ }             responsive
// {/* <Register /> */ }         responsive
// {/* <Login /> */ }            responsive
// {/* <Dashboard /> */ }        responsive
// {/* <BudgetEstimator /> */ }  responsive
// {/* <SavedTrips /> */ }
// {/* <TripDetail /> */ }
// {/* <TripPlanner /> */ }