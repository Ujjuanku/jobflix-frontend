import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Spinner from "../components/common/Spinner";
import { useAppSelector } from "../app/hooks";

// Lazy-loaded pages
const Login = lazy(() => import("../pages/candidate/Login"));
const Search = lazy(() => import("../pages/candidate/Search"));
const JobList = lazy(() => import("../pages/candidate/JobList"));
const JobDetail = lazy(() => import("../pages/candidate/JobDetail"));
const ApplyPage = lazy(() => import("../pages/candidate/Apply"));
const Success = lazy(() => import("../pages/candidate/Success"));

/* 🔐 ProtectedRoute */
function ProtectedRoute({ children }: { children: JSX.Element }) {
  const user = useAppSelector((state) => state.auth.user);
  return user ? children : <Navigate to="/login" replace />;
}

/* 🎬 Page transition wrapper */
function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
}

export default function AppRoutes() {
  const user = useAppSelector((state) => state.auth.user);
  const location = useLocation();

  return (
    <Suspense fallback={<Spinner />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Root */}
          <Route
            path="/"
            element={
              user ? (
                <Navigate to="/candidate/jobs" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Auth */}
          <Route
            path="/login"
            element={
              <Page>
                <Login />
              </Page>
            }
          />

          {/* ================= Candidate ================= */}

          <Route
            path="/candidate/jobs"
            element={
              <ProtectedRoute>
                <Page>
                  <JobList />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/jobs/:id"
            element={
              <ProtectedRoute>
                <Page>
                  <JobDetail />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/jobs/:id/apply"
            element={
              <ProtectedRoute>
                <Page>
                  <ApplyPage />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/success"
            element={
              <ProtectedRoute>
                <Page>
                  <Success />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/search"
            element={
              <ProtectedRoute>
                <Page>
                  <Search />
                </Page>
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route
            path="*"
            element={
              user ? (
                <Navigate to="/candidate/jobs" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
