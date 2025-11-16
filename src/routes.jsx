import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Login from "./pages/auth/Login";
import ClientSignup from "./pages/client/ClientSignup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ElectricianSignup from "./pages/electrician/ElectricianSignup";
import { LandingPage } from "./pages/home/LandingPage";
import ClientDashboard from "./pages/client/ClientDashboard";
import ClientChat from "./pages/client/ClientChat";
import ClientBookings from "./pages/client/ClientBookings";
import SearchElectrician from "./pages/client/SearchElectrician";
import ElectricianDashboard from "./pages/electrician/ElectricianDashboard";
import BookElectrician from "./pages/client/BookElectrician";
import ClientProfile from "./pages/client/ClientProfile";
import BookingRequests from "./pages/electrician/BookingRequests";
import EditElectricianProfile from "./pages/electrician/EditElectricianProfile";
import ElectricianChat from "./pages/electrician/ElectricianChat";
// import AdminDashboard from "./pages/admin/AdminDashboard";

const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<ClientSignup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/electrician-register" element={<ElectricianSignup />} />

      {/* CLIENT */}
      <Route
        path="/client/dashboard"
        element={
          <ProtectedRoute allowedRoles={["Client"]}>
            <ClientDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/chat"
        element={
          <ProtectedRoute allowedRoles={["Client"]}>
            <ClientChat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/bookings"
        element={
          <ProtectedRoute allowedRoles={["Client"]}>
            <ClientBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/search"
        element={
          <ProtectedRoute allowedRoles={["Client"]}>
            <SearchElectrician />
          </ProtectedRoute>
        }
      />

      <Route
        path="/client/book/:id"
        element={
          <ProtectedRoute allowedRoles={["Client"]}>
            <BookElectrician />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/profile"
        element={ 
          <ProtectedRoute allowedRoles={["Client"]}>
            <ClientProfile />
          </ProtectedRoute>
        }
      />

      {/* ELECTRICIAN */}
      <Route
        path="/electrician/dashboard"
        element={
          <ProtectedRoute allowedRoles={["Electrician"]}>
            <ElectricianDashboard />
          </ProtectedRoute>
        }
      />

      <Route 
        path="/electrician/bookings"
        element={
          <ProtectedRoute allowedRoles={["Electrician"]}>
            <BookingRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/electrician/profile"
        element={
          <ProtectedRoute allowedRoles={["Electrician"]}>
            <EditElectricianProfile />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/electrician/chat"
        element={
          <ProtectedRoute allowedRoles={["Electrician"]}>
            <ElectricianChat />
          </ProtectedRoute>
        }
      />
      
      {/* ADMIN */}
      {/* <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      /> */}

      {/* ERROR */}
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
