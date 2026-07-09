import { Navigate, Route, Routes } from 'react-router-dom';
import { ConfirmDialogProvider } from './components/common/ConfirmDialogProvider';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { LoginPage } from './features/auth/LoginPage';
import { CustomerDashboard } from './features/customer/CustomerDashboard';
import { CustomerServiceRequestsPage } from './features/customer/CustomerServiceRequestsPage';
import { VehiclesPage } from './features/customer/VehiclesPage';
import { AssignedRequestsPage } from './features/mechanic/AssignedRequestsPage';
import { MechanicDashboard } from './features/mechanic/MechanicDashboard';
import { AppLayout } from './layouts/AppLayout';
import { ForbiddenPage } from './pages/ForbiddenPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProtectedRoute, RoleProtectedRoute } from './routes/ProtectedRoute';

const HomeRedirect = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={user.role === 'CUSTOMER' ? '/customer' : '/mechanic'} replace />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route index element={<HomeRedirect />} />
        <Route element={<RoleProtectedRoute roles={['CUSTOMER']} />}>
          <Route path="/customer" element={<CustomerDashboard />} />
          <Route path="/customer/vehicles" element={<VehiclesPage />} />
          <Route path="/customer/service-requests" element={<CustomerServiceRequestsPage />} />
        </Route>
        <Route element={<RoleProtectedRoute roles={['MECHANIC']} />}>
          <Route path="/mechanic" element={<MechanicDashboard />} />
          <Route path="/mechanic/assigned-requests" element={<AssignedRequestsPage />} />
        </Route>
        <Route path="/403" element={<ForbiddenPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Route>
  </Routes>
);

const App = () => (
  <ToastProvider>
    <AuthProvider>
      <ConfirmDialogProvider />
      <AppRoutes />
    </AuthProvider>
  </ToastProvider>
);

export default App;
