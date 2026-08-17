import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Contacts from "./pages/Contacts";
import Calendar from "./pages/Calendar";

function ProtectedPage({ title, children }) {
  return (
    <ProtectedRoute>
      <Layout title={title}>
        {children}
      </Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
       

        <Route
          path="/login"
          element={<Login />}
        />

       

        <Route
          path="/dashboard"
          element={
            <ProtectedPage title="Dashboard">
              <Dashboard />
            </ProtectedPage>
          }
        />

       

        <Route
          path="/projects"
          element={
            <ProtectedPage title="Projects">
              <Projects />
            </ProtectedPage>
          }
        />


        <Route
          path="/contacts"
          element={
            <ProtectedPage title="Contacts">
              <Contacts />
            </ProtectedPage>
          }
        />

       

        <Route
          path="/calendar"
          element={
            <ProtectedPage title="Calendar">
              <Calendar />
            </ProtectedPage>
          }
        />

   

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

    

        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />
      </Routes>
    </AuthProvider>
  );
}